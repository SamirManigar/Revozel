import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { generateContactMetadata } from '@/lib/metadata';

export const metadata = generateContactMetadata();

export default function HelpPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Help Center</p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#244C3B]">
            How can we help?
          </h1>
        </div>
        <div className="space-y-4">
          {[
            {
              q: 'How does the shared product catalogue work?',
              a: 'You create each listing once inside /dashboard/products/new. The same record powers your personal storefront (/store/your-handle), central marketplace search, and direct product URL (/product/slug).',
            },
            {
              q: 'Are payments live in this build?',
              a: 'No. Checkout runs in honest test mode without charging real cards or UPI accounts. See docs/DEPLOYMENT.md and .env.example to wire Supabase and your payment provider.',
            },
            {
              q: 'How are paid digital files protected in production?',
              a: 'Paid assets live in private Supabase Storage buckets and are delivered only through short-lived server-signed URLs after confirming entitlement.',
            },
          ].map((faq) => (
            <div key={faq.q} className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6">
              <h2 className="font-heading text-base font-bold text-[#244C3B]">{faq.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#657367]">{faq.a}</p>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
