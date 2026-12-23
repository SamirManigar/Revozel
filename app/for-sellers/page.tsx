import Link from 'next/link';
import { ArrowRight, CheckCircle2, Store, ShieldCheck, Layers } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { generateBaseMetadata } from '@/lib/metadata';

export const metadata = generateBaseMetadata({
  title: 'For Sellers',
  description: 'Launch a personal storefront and sell digital products, systems, courses, and services on Revozel.',
  path: '/for-sellers',
});

export default function ForSellersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-[#E0E2D6] bg-[#F3EEE8] py-16">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">For Creators &amp; Agencies</p>
            <h1 className="mt-2 font-heading text-4xl font-extrabold tracking-tight text-[#244C3B] sm:text-5xl">
              Sell systems, assets, and services from one clean storefront
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#657367]">
              Create each product once. Publish it to your personal Revozel website, the central
              marketplace, and a direct checkout URL—with self-install and assisted setup tiers.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#124F4B]">
                Start Your Store <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/dashboard/store" className="rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-6 py-3 text-sm font-semibold text-[#244C3B] hover:bg-[#E8F0E6]">
                Try Store Editor
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            {
              icon: Store,
              title: 'Branded personal storefront',
              points: ['3 curated themes', 'Custom section order & visibility', 'Portfolio, bio & free resources'],
            },
            {
              icon: Layers,
              title: 'Single shared catalogue',
              points: ['Draft / Listed / Unlisted states', 'Zero duplicate product records', 'Direct SEO-ready product URLs'],
            },
            {
              icon: ShieldCheck,
              title: 'Trust-first specifications',
              points: ['API cost transparency', 'Last-tested date & changelog', 'Optional assisted installation'],
            },
          ].map(({ icon: Icon, title, points }) => (
            <div key={title} className="rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0E6] text-[#244C3B]">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-[#244C3B]">{title}</h2>
              <ul className="mt-3 space-y-2 text-sm text-[#657367]">
                {points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#17645F]" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
