import { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CreatorStorefrontClient } from '@/components/store/CreatorStorefrontClient';
import { SEED_CREATORS } from '@/data/catalog';
import { generateBaseMetadata } from '@/lib/metadata';

type StorePageProps = {
  params: Promise<{ storeSlug: string }>;
};

export async function generateMetadata({ params }: StorePageProps): Promise<Metadata> {
  const { storeSlug } = await params;
  const creator = SEED_CREATORS.find((c) => c.handle === storeSlug);

  if (!creator) {
    return generateBaseMetadata({
      title: 'Creator Storefront',
      description: 'Personal creator storefront on Revozel.',
      path: `/store/${storeSlug}`,
    });
  }

  return generateBaseMetadata({
    title: creator.seoTitle || `${creator.storeName} — Storefront`,
    description: creator.seoDescription || creator.bio,
    path: `/store/${creator.handle}`,
    image: creator.coverImageUrl,
  });
}

export default async function StorePage({ params }: StorePageProps) {
  const { storeSlug } = await params;
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="flex-1">
        <CreatorStorefrontClient handle={storeSlug} />
      </main>
      <SiteFooter />
    </div>
  );
}
