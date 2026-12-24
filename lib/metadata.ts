import { Metadata } from 'next';
import {
  siteConfig,
  getCanonicalUrl,
  generateOGMetadata,
  generateTwitterMetadata,
} from './seo';

export function generateBaseMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = title === siteConfig.name ? `${siteConfig.name} — ${siteConfig.tagline}` : `${title} | ${siteConfig.name}`;
  const canonicalUrl = getCanonicalUrl(path);

  const metadata: Metadata = {
    // Root layout template appends "| Revozel"; pass the bare title here to
    // avoid "Marketplace | Revozel | Revozel". Home uses an absolute title.
    title: title === siteConfig.name ? { absolute: fullTitle } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: generateOGMetadata({
      title: fullTitle,
      description,
      image,
      url: canonicalUrl,
    }),
    twitter: generateTwitterMetadata({
      title: fullTitle,
      description,
      image,
    }),
  };

  if (noIndex) {
    metadata.robots = {
      index: false,
      follow: false,
    };
  }

  return metadata;
}

export function generateHomeMetadata(): Metadata {
  return generateBaseMetadata({
    title: siteConfig.name,
    description: siteConfig.description,
    path: '/',
  });
}

export function generateAboutMetadata(): Metadata {
  return generateBaseMetadata({
    title: 'About Revozel',
    description:
      'Revozel empowers independent creators, developers, and digital entrepreneurs with personal storefronts and a curated business systems marketplace.',
    path: '/about',
  });
}

export function generateContactMetadata(): Metadata {
  return generateBaseMetadata({
    title: 'Contact & Help',
    description:
      'Get in touch with Revozel. Support for creators, developers, agencies, and buyers.',
    path: '/help',
  });
}

export function generatePrivacyMetadata(): Metadata {
  return generateBaseMetadata({
    title: 'Privacy Policy',
    description:
      'Read our privacy policy to understand how Revozel collects, uses, and protects your personal information.',
    path: '/privacy-policy',
  });
}

export function generateTermsMetadata(): Metadata {
  return generateBaseMetadata({
    title: 'Terms of Service',
    description:
      'Review the terms and conditions for using the Revozel platform and marketplace.',
    path: '/terms-of-service',
  });
}

export function generateGSTMetadata(): Metadata {
  return generateBaseMetadata({
    title: 'GST & Taxes',
    description:
      'Understand GST and tax considerations for buying and selling digital products on Revozel.',
    path: '/gst-taxes',
  });
}

export function generateDiscoverMetadata(): Metadata {
  return generateBaseMetadata({
    title: 'Marketplace',
    description:
      'Explore creator operating systems, AI workflows, developer tools, courses, and digital resources on Revozel.',
    path: '/marketplace',
  });
}

export function generateBlogMetadata(): Metadata {
  return generateBaseMetadata({
    title: 'Resources & Guides',
    description: 'Insights, system breakdowns, and playbooks for independent creators and developers.',
    path: '/resources',
  });
}

export function generateAuthMetadata(pageName: string): Metadata {
  return generateBaseMetadata({
    title: pageName
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' '),
    description: `${pageName} page for Revozel`,
    path: `/${pageName}`,
    noIndex: true,
  });
}

export function generateDashboardMetadata(pageName?: string): Metadata {
  const title = pageName ? `${pageName} — Dashboard` : 'Seller Dashboard';
  return generateBaseMetadata({
    title,
    description: 'Manage your Revozel storefront, products, orders, and analytics.',
    path: pageName ? `/dashboard/${pageName}` : '/dashboard',
    noIndex: true,
  });
}
