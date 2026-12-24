import { createAdminClient } from '@/lib/supabase/admin';
import { deriveEntitlement, hasPlan, type Entitlement } from './entitlement';
import type { PlanKey } from '@/lib/paddle/plans';

export { hasPlan };
export type { Entitlement };

const NO_ENTITLEMENT: Entitlement = {
  plan: null, status: null, active: false,
  currentPeriodEnd: null, cancelAtPeriodEnd: false,
};

/**
 * DB-backed entitlement for a server-verified user id. Reads only
 * webhook-written subscription rows via the service role. Returns the
 * empty entitlement when Supabase/admin env is unconfigured (fail closed:
 * no plan access in demo mode, and never from localStorage/callbacks).
 */
export async function getEntitlement(userId: string): Promise<Entitlement> {
  const admin = createAdminClient();
  if (!admin) return NO_ENTITLEMENT;
  const { data, error } = await admin
    .from('subscriptions')
    .select('plan, status, current_period_end, cancel_at_period_end')
    .eq('user_id', userId);
  if (error || !data) return NO_ENTITLEMENT;
  return deriveEntitlement(data);
}

export async function userHasPlan(userId: string, plan: PlanKey): Promise<boolean> {
  return hasPlan(await getEntitlement(userId), plan);
}
