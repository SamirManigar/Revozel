import { planForPriceId, type PlanKey, type PriceEnv } from './plans.ts';

export interface PaddleEvent {
  event_id: string;
  event_type: string;
  occurred_at: string;
  data: Record<string, unknown>;
}

export function parsePaddleEvent(rawBody: string): PaddleEvent | null {
  try {
    const parsed = JSON.parse(rawBody) as Record<string, unknown>;
    if (
      typeof parsed.event_id !== 'string' ||
      typeof parsed.event_type !== 'string' ||
      typeof parsed.occurred_at !== 'string' ||
      typeof parsed.data !== 'object' || parsed.data === null
    ) return null;
    return {
      event_id: parsed.event_id,
      event_type: parsed.event_type,
      occurred_at: parsed.occurred_at,
      data: parsed.data as Record<string, unknown>,
    };
  } catch {
    return null;
  }
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function isUuid(value: unknown): value is string {
  return typeof value === 'string' && UUID_RE.test(value);
}

export interface SubscriptionUpdate {
  userId: string;
  paddleSubscriptionId: string;
  paddleCustomerId: string | null;
  priceId: string;
  plan: PlanKey;
  status: string;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  scheduledChange: unknown;
}

function str(v: unknown): string | null {
  return typeof v === 'string' && v ? v : null;
}

/**
 * Extract a subscription upsert from a Paddle event, or a reason it cannot
 * produce one. Handles subscription.* events (data = subscription) and
 * transaction.completed (data = transaction with subscription_id + items).
 * User identity comes only from server-generated custom_data.user_id.
 */
export function extractSubscriptionUpdate(
  event: PaddleEvent,
  priceEnv: PriceEnv,
): { update: SubscriptionUpdate } | { ignore: string } {
  const d = event.data;
  const customData = (d.custom_data ?? {}) as Record<string, unknown>;
  const userId = customData.user_id;
  if (!isUuid(userId)) return { ignore: 'missing_or_invalid_custom_data_user_id' };

  const isTransaction = event.event_type.startsWith('transaction.');
  const paddleSubscriptionId = isTransaction ? str(d.subscription_id) : str(d.id);
  if (!paddleSubscriptionId) return { ignore: 'no_subscription_id' };

  // Price id: subscription items[0].price.id, or transaction items[0].price.id
  const items = Array.isArray(d.items) ? (d.items as Record<string, unknown>[]) : [];
  const firstPrice = (items[0]?.price ?? {}) as Record<string, unknown>;
  const priceId = str(firstPrice.id);
  if (!priceId) return { ignore: 'no_price_id' };
  const plan = planForPriceId(priceId, priceEnv);
  if (!plan) return { ignore: 'unknown_price_id' };

  let status = str(d.status) ?? 'active';
  if (event.event_type === 'subscription.canceled') status = 'canceled';
  if (event.event_type === 'subscription.paused') status = 'paused';
  if (event.event_type === 'subscription.resumed') status = 'active';
  if (event.event_type === 'subscription.past_due') status = 'past_due';
  if (isTransaction) status = 'active';
  if (!['active', 'trialing', 'past_due', 'paused', 'canceled'].includes(status)) {
    return { ignore: `unhandled_status_${status}` };
  }

  const period = (d.current_billing_period ?? {}) as Record<string, unknown>;
  const scheduledChange = (d.scheduled_change ?? null) as Record<string, unknown> | null;
  const cancelAtPeriodEnd =
    status === 'canceled' ||
    scheduledChange?.action === 'cancel';

  return {
    update: {
      userId,
      paddleSubscriptionId,
      paddleCustomerId: str(d.customer_id),
      priceId,
      plan,
      status,
      currentPeriodStart: str(period.starts_at),
      currentPeriodEnd: str(period.ends_at),
      cancelAtPeriodEnd,
      scheduledChange: scheduledChange ?? null,
    },
  };
}

export const HANDLED_EVENT_TYPES = new Set([
  'transaction.completed',
  'transaction.payment_failed',
  'subscription.created',
  'subscription.updated',
  'subscription.canceled',
  'subscription.paused',
  'subscription.resumed',
  'subscription.past_due',
]);
