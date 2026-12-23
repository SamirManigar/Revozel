import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { generateAboutMetadata } from '@/lib/metadata';

export const metadata = generateAboutMetadata();

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">About Revozel</p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#244C3B]">
            Create. Showcase. Sell. Discover.
          </h1>
        </div>
        <div className="rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-8 space-y-4 text-sm leading-relaxed text-[#24352B]/90 sm:text-base">
          <p>
            Revozel is a global creator storefront and digital business systems marketplace built
            for independent makers—YouTube creators, educators, AI &amp; automation specialists,
            developers, 3D artists, designers, and small agencies.
          </p>
          <p>
            Rather than burying useful tools under generic PDFs, Revozel spotlights practical,
            well-documented operating systems with transparent dependencies, API costs, version
            changelogs, last-tested dates, and optional assisted installation.
          </p>
          <p className="text-xs text-[#657367]">
            Built by transforming the MIT-licensed GetVik frontend foundation into the Revozel
            SaaS architecture. Original MIT license obligations are preserved in <code>LICENSE</code>.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/marketplace" className="rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white">
            Explore Marketplace
          </Link>
          <Link href="/creators" className="rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-5 py-2.5 text-sm font-semibold text-[#244C3B]">
            View Creators
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
