import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { generateBaseMetadata } from '@/lib/metadata';
import { PlanCheckoutButton } from '@/components/billing/PlanCheckoutButton';

export const metadata = generateBaseMetadata({
  title: 'Pricing',
  description: 'Simple, transparent pricing plans for creators and studios selling on Revozel.',
  path: '/pricing',
});

const PLANS = [
  {
    name: 'Starter',
    price: '₹0',
    period: '/ month',
    fee: 'Illustrative 8% marketplace fee',
    features: ['Personal storefront (/store/handle)', 'Up to 5 active listings', 'Free resource hosting', 'Shared catalogue sync'],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Creator Pro',
    price: '₹999',
    period: '/ month',
    fee: 'Illustrative 3% marketplace fee',
    features: ['Unlimited products & systems', 'All 3 storefront themes', 'Assisted install add-ons', 'Custom domain readiness'],
    cta: 'Subscribe to Creator Pro',
    planKey: 'creator_pro' as const,
    highlight: true,
  },
  {
    name: 'Studio / Agency',
    price: '₹2,499',
    period: '/ month',
    fee: 'Illustrative 1.5% marketplace fee',
    features: ['Multi-member team access', 'Priority moderation review', 'Course & membership modules', 'Dedicated onboarding support'],
    cta: 'Subscribe to Studio',
    planKey: 'studio' as const,
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Pricing</p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#244C3B]">
            Transparent plans that grow with your store
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#657367]">
            Indicative launch pricing tiers. Subscriptions run through Paddle
            (Sandbox test mode until launch) and activate only after verified
            payment confirmation. Marketplace creator payouts are separate.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-7 ${
                plan.highlight
                  ? 'border-[#17645F] bg-[#244C3B] text-[#F3EEE8] shadow-md'
                  : 'border-[#E0E2D6] bg-[#FFFEFA] text-[#24352B]'
              }`}
            >
              <h2 className="font-heading text-lg font-bold">{plan.name}</h2>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-heading text-4xl font-extrabold">{plan.price}</span>
                <span className={`text-sm ${plan.highlight ? 'text-[#A5C3AA]' : 'text-[#657367]'}`}>
                  {plan.period}
                </span>
              </div>
              <p className={`mt-1 text-xs ${plan.highlight ? 'text-[#E5E8CE]' : 'text-[#657367]'}`}>
                {plan.fee}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        plan.highlight ? 'text-[#A5C3AA]' : 'text-[#17645F]'
                      }`}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              {'planKey' in plan && plan.planKey ? (
                <PlanCheckoutButton plan={plan.planKey} label={plan.cta} highlight={plan.highlight} />
              ) : (
                <Link
                  href="/register"
                  className="mt-8 block rounded-lg bg-[#17645F] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#124F4B]"
                >
                  {plan.cta}
                </Link>
              )}
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
