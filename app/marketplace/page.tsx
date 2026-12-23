import { Suspense } from 'react';
import { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { MarketplaceClient } from '@/components/marketplace/MarketplaceClient';
import { generateDiscoverMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateDiscoverMetadata();

export default function MarketplacePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#5B695D]">Loading marketplace...</div>}>
          <MarketplaceClient />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
