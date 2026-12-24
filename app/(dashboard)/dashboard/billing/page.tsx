import React from 'react';
import Link from 'next/link';
import { CreditCard } from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { getCurrentUser } from '@/lib/auth/server';
import { getEntitlement } from '@/lib/billing/server';
import { PLANS } from '@/lib/paddle/plans';
import { PortalButton } from '@/components/billing/PortalButton';

/**
 * DB-backed billing status. Plan/entitlement come only from webhook-written
 * subscription rows for the server-verified user. Unconfigured/demo mode
 * shows an honest Starter demo state — never a localStorage plan.
 */
export default async function BillingPage() {
  const configured = isSupabaseConfigured();
  const user = configured ? await getCurrentUser() : null;
  const entitlement = user ? await getEntitlement(user.id) : null;
  const planName = entitlement?.plan ? PLANS[entitlement.plan].name : 'Starter Plan';
  const periodEnd = entitlement?.currentPeriodEnd
    ? new Date(entitlement.currentPeriodEnd).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric',
      })
    : null;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Plan &amp; Invoices</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">Billing</h1>
        <p className="mt-1 text-sm text-[#657367]">
          {!configured
            ? 'Demo mode: Supabase auth and Paddle billing are not configured yet, so no real subscription exists. Pricing stays available to preview.'
            : !user
              ? 'Sign in to see your subscription status.'
              : 'Your plan activates only after Paddle confirms payment via verified webhook.'}
        </p>
      </div>

      <div className="rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0E6] text-[#244C3B]">
              <CreditCard className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-[#24352B]">
                {configured && user ? planName : 'Starter Plan (Demo)'}
              </h2>
              <p className="text-xs text-[#657367]">
                {!configured || !user
                  ? 'No card on file · ₹0 / month'
                  : entitlement?.active
                    ? `Status: ${entitlement.status}${periodEnd ? ` · ${entitlement.cancelAtPeriodEnd ? 'Access until' : 'Renews'} ${periodEnd}` : ''}`
                    : 'No active paid subscription · ₹0 / month'}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            {configured && user && entitlement?.active && <PortalButton />}
            <Link href="/pricing"
              className="rounded-lg bg-[#17645F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#124F4B]">
              View Plans
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
