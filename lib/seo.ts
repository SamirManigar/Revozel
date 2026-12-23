import { Metadata } from 'next';

// Official Revozel site configuration
export const siteConfig = {
  name: 'Revozel',
  tagline: 'Create. Showcase. Sell. Discover.',
  description:
    'Discover powerful digital products, creator resources, developer tools, and business systems built by independent makers. Launch your own storefront on Revozel.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://revozel.com',
  ogImage: '/brand/logo.svg',
  links: {
    twitter: 'https://x.com/revozel',
    github: 'https://github.com/revozel',
  },
};

export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${cleanPath}`;
}

export function generateOGMetadata({
  title,
  description,
  image,
  url,
  type = 'website',
}: {
  title: string;
  description: string;
  image?: string;
  url: string;
  type?: 'website' | 'article';
}): Metadata['openGraph'] {
  return {
    title,
    description,
    url,
    siteName: siteConfig.name,
    type,
    images: [
      {
        url: image || siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    locale: 'en_US',
  };
}

export function generateTwitterMetadata({
  title,
  description,
  image,
}: {
  title: string;
  description: string;
  image?: string;
}): Metadata['twitter'] {
  return {
    card: 'summary_large_image',
    title,
    description,
    images: [image || siteConfig.ogImage],
    creator: '@revozel',
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    logo: {
      '@type': 'ImageObject',
      url: `${siteConfig.url}/brand/mark.svg`,
      width: 512,
      height: 512,
    },
    description: siteConfig.description,
    sameAs: [siteConfig.links.twitter],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      url: `${siteConfig.url}/help`,
      email: 'support@revozel.com',
    },
  };
}

export function generateProductSchema({
  name,
  description,
  image,
  price,
  currency = 'INR',
  availability = 'InStock',
  url,
  brand,
  ratingValue,
  reviewCount,
}: {
  name: string;
  description: string;
  image: string;
  price: number;
  currency?: string;
  availability?: 'InStock' | 'OutOfStock' | 'PreOrder';
  url: string;
  brand: string;
  ratingValue?: number;
  reviewCount?: number;
}) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image,
    url,
    brand: {
      '@type': 'Brand',
      name: brand,
    },
    offers: {
      '@type': 'Offer',
      price: price.toString(),
      priceCurrency: currency,
      availability: `https://schema.org/${availability}`,
      url,
    },
  };

  if (ratingValue && reviewCount && reviewCount > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: ratingValue.toString(),
      reviewCount: reviewCount.toString(),
      bestRating: '5',
      worstRating: '1',
    };
  }

  return schema;
}

export function generateProfilePageSchema({
  name,
  url,
  image,
  description,
}: {
  name: string;
  url: string;
  image?: string;
  description?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name,
    url,
    image,
    description,
    mainEntity: {
      '@type': 'Person',
      name,
      image,
      description,
    },
  };
}

export function generateWebPageSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateJsonLd(data: object) {
  return {
    __html: JSON.stringify(data),
  };
}
