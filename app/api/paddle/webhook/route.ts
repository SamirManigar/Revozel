import { NextResponse, type NextRequest } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { verifyPaddleSignature } from '@/lib/paddle/signature';
import { priceEnvFromProcess } from '@/lib/paddle/plans';
import {
  extractSubscriptionUpdate,
  HANDLED_EVENT_TYPES,
  parsePaddleEvent,
} from '@/lib/paddle/webhook';
import { isStaleEvent } from '@/lib/billing/entitlement';

export const runtime = 'nodejs';

/**
 * Paddle webhook: the ONLY path that activates subscription entitlements.
 * Raw-body HMAC verification -> idempotent event log (insert-first) ->
 * occurred_at-ordered subscription upsert via service role.
 * 400 bad signature/malformed, 503 unconfigured, 500 transient DB failure
 * (Paddle retries), 200 processed/duplicate/ignored-known.
 */
export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const secret = process.env.PADDLE_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return NextResponse.json({ error: 'Webhook secret not configured.' }, { status: 503 });
  }
  const signature = request.headers.get('paddle-signature');
  if (!verifyPaddleSignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 });
  }
  const event = parsePaddleEvent(rawBody);
  if (!event) {
    return NextResponse.json({ error: 'Malformed event.' }, { status: 400 });
  }
  const admin = createAdminClient();
  if (!admin) {
    return NextResponse.json({ error: 'Database not configured.' }, { status: 503 });
  }

  // Idempotency: insert-first on event_id. Duplicate delivery -> 200 no-op.
  const { error: insertError } = await admin.from('paddle_events').insert({
    event_id: event.event_id,
    event_type: event.event_type,
    occurred_at: event.occurred_at,
    payload: event,
  });
  if (insertError) {
    if (insertError.code === '23505') {
      return NextResponse.json({ received: true, duplicate: true });
    }
    console.error('paddle webhook: event insert failed', insertError.message);
    return NextResponse.json({ error: 'Transient failure.' }, { status: 500 });
  }

  const finish = async (result: string, status = 200) => {
    await admin
      .from('paddle_events')
      .update({ processed_at: new Date().toISOString(), processing_result: result })
      .eq('event_id', event.event_id);
    return NextResponse.json({ received: true, result }, { status });
  };

  try {
    if (!HANDLED_EVENT_TYPES.has(event.event_type)) {
      return finish('ignored_unhandled_type');
    }
    if (event.event_type === 'transaction.payment_failed') {
      // Subscription past_due event carries the state change; record only.
      return finish('recorded_payment_failed');
    }
    const extracted = extractSubscriptionUpdate(event, priceEnvFromProcess());
    if ('ignore' in extracted) {
      return finish(`ignored_${extracted.ignore}`);
    }
    const u = extracted.update;

    // Profile must exist (custom_data was server-generated for a real user).
    const { data: profile } = await admin
      .from('profiles')
      .select('id')
      .eq('id', u.userId)
      .single();
    if (!profile) return finish('ignored_unknown_user');

    // Ordering guard against out-of-order delivery.
    const { data: existing } = await admin
      .from('subscriptions')
      .select('id, user_id, last_event_occurred_at')
      .eq('paddle_subscription_id', u.paddleSubscriptionId)
      .maybeSingle();
    if (existing && existing.user_id !== u.userId) {
      return finish('ignored_user_mismatch');
    }
    if (existing && isStaleEvent(event.occurred_at, existing.last_event_occurred_at)) {
      return finish('ignored_stale_event');
    }

    if (u.paddleCustomerId) {
      const { error } = await admin.from('paddle_customers').upsert(
        { user_id: u.userId, paddle_customer_id: u.paddleCustomerId, updated_at: new Date().toISOString() },
        { onConflict: 'user_id' },
      );
      if (error) throw error;
    }

    const { error: upsertError } = await admin.from('subscriptions').upsert(
      {
        user_id: u.userId,
        paddle_subscription_id: u.paddleSubscriptionId,
        paddle_customer_id: u.paddleCustomerId,
        price_id: u.priceId,
        plan: u.plan,
        status: u.status,
        current_period_start: u.currentPeriodStart,
        current_period_end: u.currentPeriodEnd,
        cancel_at_period_end: u.cancelAtPeriodEnd,
        scheduled_change: u.scheduledChange,
        last_event_occurred_at: event.occurred_at,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'paddle_subscription_id' },
    );
    if (upsertError) throw upsertError;
    return finish('processed');
  } catch (err) {
    console.error('paddle webhook: processing failed', err);
    // Leave processed_at null; 500 makes Paddle retry. NOTE: the event row
    // already exists, so a retry hits the duplicate path — clear the row so
    // the retry can actually reprocess.
    await admin.from('paddle_events').delete().eq('event_id', event.event_id);
    return NextResponse.json({ error: 'Transient failure.' }, { status: 500 });
  }
}
