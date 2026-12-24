/** Pure plan/price mapping for Revozel's two approved Paddle Sandbox plans.
 * No env access here so it stays unit-testable; callers pass env values. */
export type PlanKey = 'creator_pro' | 'studio';

export const PLANS: Record<PlanKey, { name: string; priceInr: number }> = {
  creator_pro: { name: 'Revozel Creator Pro', priceInr: 999 },
  studio: { name: 'Revozel Studio', priceInr: 2499 },
};

export function isPlanKey(value: unknown): value is PlanKey {
  return value === 'creator_pro' || value === 'studio';
}

export interface PriceEnv {
  creatorProPriceId?: string | null;
  studioPriceId?: string | null;
}

export function priceIdForPlan(plan: PlanKey, env: PriceEnv): string | null {
  const id = plan === 'creator_pro' ? env.creatorProPriceId : env.studioPriceId;
  return id?.trim() || null;
}

/** Reverse mapping used by webhooks. Unknown price -> null (record the
 * event, grant no entitlement). */
export function planForPriceId(priceId: string | null | undefined, env: PriceEnv): PlanKey | null {
  if (!priceId) return null;
  if (env.creatorProPriceId && priceId === env.creatorProPriceId.trim()) return 'creator_pro';
  if (env.studioPriceId && priceId === env.studioPriceId.trim()) return 'studio';
  return null;
}

export function priceEnvFromProcess(): PriceEnv {
  return {
    creatorProPriceId: process.env.PADDLE_PRICE_CREATOR_PRO,
    studioPriceId: process.env.PADDLE_PRICE_STUDIO,
  };
}
