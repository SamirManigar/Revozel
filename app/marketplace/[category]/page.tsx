import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { MarketplaceClient } from '@/components/marketplace/MarketplaceClient';
import { slugToCategory } from '@/types/revozel';
import { generateBaseMetadata } from '@/lib/metadata';

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const resolved = slugToCategory(category);
  if (!resolved) return { title: 'Category Not Found' };

  return generateBaseMetadata({
    title: `${resolved} — Marketplace`,
    description: `Explore curated ${resolved.toLowerCase()} from independent creators and builders on Revozel.`,
    path: `/marketplace/${category}`,
  });
}

export default async function MarketplaceCategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const resolved = slugToCategory(category);

  if (!resolved) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#5B695D]">Loading category...</div>}>
          <MarketplaceClient initialCategory={resolved} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
