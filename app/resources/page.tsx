import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { generateBlogMetadata } from '@/lib/metadata';

export const metadata = generateBlogMetadata();

const GUIDES = [
  {
    tag: 'Playbook',
    title: 'Packaging a YouTube Production OS buyers actually adopt',
    summary: 'How to scope Notion views, write concise SOPs, and avoid bloated dashboards.',
    href: '/product/youtube-production-os',
  },
  {
    tag: 'Architecture',
    title: 'Self-install vs Assisted installation: pricing both cleanly',
    summary: 'Turn one digital product into an offer ladder that serves solo makers and agencies.',
    href: '/product/video-agency-client-os',
  },
  {
    tag: 'Checklist',
    title: '28-Point Storefront Launch Checklist',
    summary: 'Free resource covering visual hierarchy, honest claims, licences, and mobile QA.',
    href: '/product/free-storefront-launch-checklist',
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Resources &amp; Guides</p>
        <h1 className="mt-1 font-heading text-4xl font-extrabold text-[#244C3B]">
          Build better digital products
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#657367] sm:text-base">
          Practical guides for structuring storefronts, documenting technical systems, and launching sustainably.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GUIDES.map((g) => (
            <Link
              key={g.title}
              href={g.href}
              className="group rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 transition-all hover:border-[#789575] hover:shadow-sm"
            >
              <span className="rounded-md bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">
                {g.tag}
              </span>
              <h2 className="mt-3 font-heading text-lg font-bold text-[#24352B] group-hover:text-[#17645F]">
                {g.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#657367]">{g.summary}</p>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
