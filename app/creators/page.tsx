import { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CreatorsDirectoryClient } from '@/components/creators/CreatorsDirectoryClient';
import { generateBaseMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateBaseMetadata({
  title: 'Creators',
  description: 'Meet independent creators, developers, and systems architects running storefronts on Revozel.',
  path: '/creators',
});

export default function CreatorsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="flex-1">
        <CreatorsDirectoryClient />
      </main>
      <SiteFooter />
    </div>
  );
}
