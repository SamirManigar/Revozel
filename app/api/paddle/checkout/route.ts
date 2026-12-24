import { NextResponse, type NextRequest } from 'next/server';
import { getCurrentUser } from '@/lib/auth/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { isPlanKey, priceEnvFromProcess, priceIdForPlan, PLANS } from '@/lib/paddle/plans';

/**
 * POST /api/paddle/checkout { plan: 'creator_pro' | 'studio' }
 * Server-authoritative: verifies the Supabase user, maps plan -> price ID
 * from env, and generates custom_data { user_id, plan } server-side.
 * The client never supplies user_id or price. Fails closed (503) when
 * Supabase/Paddle env is unconfigured; 401 when signed out.
 * This route grants NO entitlement — that happens only via verified webhook.
 */
export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Billing is not configured yet (Supabase auth required).' },
      { status: 503 },
    );
  }
  const paddleEnv = process.env.PADDLE_ENV?.trim() || 'sandbox';
  if (paddleEnv !== 'sandbox' && paddleEnv !== 'production') {
    return NextResponse.json({ error: 'Invalid PADDLE_ENV.' }, { status: 503 });
  }
  const clientToken = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN?.trim();
  if (!clientToken) {
    return NextResponse.json(
      { error: 'Billing is not configured yet (Paddle client token missing).' },
      { status: 503 },
    );
  }
  // Token/environment mismatch guard: sandbox tokens start with test_.
  if (paddleEnv === 'sandbox' && !clientToken.startsWith('test_')) {
    return NextResponse.json({ error: 'Paddle token does not match sandbox environment.' }, { status: 503 });
  }
  if (paddleEnv === 'production' && !clientToken.startsWith('live_')) {
    return NextResponse.json({ error: 'Paddle token does not match production environment.' }, { status: 503 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Sign in required.' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
  const plan = (body as { plan?: unknown })?.plan;
  if (!isPlanKey(plan)) {
    return NextResponse.json({ error: 'Unknown plan.' }, { status: 400 });
  }
  const priceId = priceIdForPlan(plan, priceEnvFromProcess());
  if (!priceId) {
    return NextResponse.json(
      { error: `Price ID for ${PLANS[plan].name} is not configured.` },
      { status: 503 },
    );
  }

  return NextResponse.json({
    environment: paddleEnv,
    clientToken,
    items: [{ priceId, quantity: 1 }],
    customer: user.email ? { email: user.email } : undefined,
    customData: { user_id: user.id, plan },
  });
}
