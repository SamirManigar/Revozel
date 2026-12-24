import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ContactForm } from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Revozel for creator, buyer, and marketplace support.',
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Contact</p>
        <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#244C3B]">
          Talk to Revozel
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#657367]">
          Questions about storefronts, listings, or demo orders? Check the{' '}
          <Link href="/help" className="font-semibold text-[#17645F] hover:underline">
            Help Center
          </Link>{' '}
          first, or send a message below.
        </p>
        <div className="mt-8">
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
