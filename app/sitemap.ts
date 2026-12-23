import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo';
import { REVOZEL_CATEGORIES, categoryToSlug } from '@/types/revozel';
import { SEED_CREATORS, SEED_PRODUCTS } from '@/data/catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    '',
    '/marketplace',
    '/creators',
    '/for-sellers',
    '/for-developers',
    '/resources',
    '/about',
    '/pricing',
    '/help',
    '/privacy-policy',
    '/terms-of-service',
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const categoryRoutes = REVOZEL_CATEGORIES.map((c) => ({
    url: `${siteConfig.url}/marketplace/${categoryToSlug(c)}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const storeRoutes = SEED_CREATORS.map((c) => ({
    url: `${siteConfig.url}/store/${c.handle}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const productRoutes = SEED_PRODUCTS.filter(
    (p) => p.visibility === 'published_listed'
  ).map((p) => ({
    url: `${siteConfig.url}/product/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...storeRoutes, ...productRoutes];
}
