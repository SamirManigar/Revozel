import type { PlanKey } from '../paddle/plans.ts';

export type SubscriptionStatus =
  | 'active' | 'trialing' | 'past_due' | 'paused' | 'canceled' | string;

export interface SubscriptionRow {
  plan: PlanKey | string;
  status: SubscriptionStatus;
  current_period_end: string | null;
  cancel_at_period_end?: boolean | null;
}

export interface Entitlement {
  plan: PlanKey | null;
  status: string | null;
  active: boolean;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
}

const PLAN_RANK: Record<string, number> = { creator_pro: 1, studio: 2 };

/**
 * Derive entitlement from subscription rows. Rules (documented decision):
 * - active / trialing: entitled.
 * - canceled with cancel_at_period_end and period end in the future:
 *   entitled until period end (paid time is honoured).
 * - past_due: entitled during a 7-day grace window after period end
 *   (dunning recovery), then not entitled.
 * - paused / canceled-expired / anything else: not entitled.
 * Highest entitled plan wins. Entitlements come ONLY from webhook-written
 * DB rows — never from a checkout callback or localStorage.
 */
export function deriveEntitlement(
  rows: SubscriptionRow[],
  now: Date = new Date(),
): Entitlement {
  let best: Entitlement = {
    plan: null, status: null, active: false,
    currentPeriodEnd: null, cancelAtPeriodEnd: false,
  };
  for (const row of rows) {
    if (!(row.plan in PLAN_RANK)) continue;
    const periodEnd = row.current_period_end ? new Date(row.current_period_end) : null;
    let entitled = false;
    if (row.status === 'active' || row.status === 'trialing') entitled = true;
    else if (row.status === 'canceled' && row.cancel_at_period_end && periodEnd && periodEnd > now) entitled = true;
    else if (row.status === 'past_due') {
      const graceEnd = periodEnd ? new Date(periodEnd.getTime() + 7 * 24 * 3600 * 1000) : null;
      entitled = graceEnd ? now <= graceEnd : true;
    }
    if (!entitled) continue;
    if (!best.plan || PLAN_RANK[row.plan] > PLAN_RANK[best.plan]) {
      best = {
        plan: row.plan as PlanKey,
        status: row.status,
        active: true,
        currentPeriodEnd: row.current_period_end,
        cancelAtPeriodEnd: Boolean(row.cancel_at_period_end),
      };
    }
  }
  return best;
}

export function hasPlan(entitlement: Entitlement, required: PlanKey): boolean {
  if (!entitlement.active || !entitlement.plan) return false;
  return PLAN_RANK[entitlement.plan] >= PLAN_RANK[required];
}

/** Ordering guard: an event is stale if its occurred_at is not newer than
 * the last applied event for that subscription. */
export function isStaleEvent(
  eventOccurredAt: string,
  lastAppliedOccurredAt: string | null | undefined,
): boolean {
  if (!lastAppliedOccurredAt) return false;
  return new Date(eventOccurredAt).getTime() <= new Date(lastAppliedOccurredAt).getTime();
}
