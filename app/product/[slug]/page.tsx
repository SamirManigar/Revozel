import { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProductDetailClient } from '@/components/marketplace/ProductDetailClient';
import { SEED_PRODUCTS } from '@/data/catalog';
import { generateBaseMetadata } from '@/lib/metadata';

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = SEED_PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return generateBaseMetadata({
      title: 'Product Listing',
      description: 'Digital product listing on Revozel.',
      path: `/product/${slug}`,
    });
  }

  return generateBaseMetadata({
    title: product.title,
    description: product.summary,
    path: `/product/${product.slug}`,
    image: product.media?.[0]?.url,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="flex-1">
        <ProductDetailClient slug={slug} />
      </main>
      <SiteFooter />
    </div>
  );
}
