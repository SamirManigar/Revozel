export type ProductType =
  | 'system'
  | 'digital_download'
  | 'creative_asset'
  | 'course'
  | 'developer_tool'
  | 'service'
  | 'membership';

export type ProductVisibility =
  | 'draft'
  | 'published_listed'
  | 'published_unlisted';

export type SetupDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type StoreThemeId = 'editorial-ivory' | 'evergreen-studio' | 'sage-minimal';

export type StoreSectionId =
  | 'featured_products'
  | 'systems'
  | 'digital_products'
  | 'free_resources'
  | 'courses'
  | 'developer_tools'
  | 'services'
  | 'featured_work'
  | 'about'
  | 'testimonials';

export interface StoreSectionConfig {
  id: StoreSectionId;
  label: string;
  visible: boolean;
  order: number;
}

export interface StorePortfolioItem {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  href?: string;
  tag: string;
}

export interface StoreTestimonial {
  id: string;
  author: string;
  role: string;
  quote: string;
}

export interface RevozelCreator {
  id: string;
  handle: string;
  name: string;
  storeName: string;
  headline: string;
  bio: string;
  about: string;
  profileImageUrl: string;
  coverImageUrl: string;
  location?: string;
  skills: string[];
  specialties: string[];
  isVerified: boolean;
  storePublished: boolean;
  theme: StoreThemeId;
  socials: {
    website?: string;
    x?: string;
    instagram?: string;
    youtube?: string;
    github?: string;
  };
  seoTitle?: string;
  seoDescription?: string;
  featuredProductIds: string[];
  sections: StoreSectionConfig[];
  portfolio: StorePortfolioItem[];
  testimonials: StoreTestimonial[];
}

export interface ProductChangelogEntry {
  version: string;
  date: string;
  notes: string;
}

export interface ProductSystemSpecs {
  problemSolved: string;
  expectedResult: string;
  demoUrl?: string;
  supportedApps: string[];
  dependencies: string[];
  apiCosts?: string;
  setupDifficulty: SetupDifficulty;
  installInstructions: string;
  lastTestedDate: string;
  supportedVersion: string;
  supportInfo: string;
  assistedInstallAvailable: boolean;
  assistedInstallPrice?: number;
  assistedInstallTurnaround?: string;
  changelog: ProductChangelogEntry[];
}

export interface CourseModuleSummary {
  id: string;
  title: string;
  lessonsCount: number;
  duration: string;
  previewAvailable?: boolean;
}

export interface RevozelProductFile {
  name: string;
  size: string;
  format: string;
  storageKey?: string;
}

export interface RevozelProduct {
  id: string;
  slug: string;
  creatorHandle: string;
  title: string;
  summary: string;
  description: string;
  category: RevozelCategory;
  productType: ProductType;
  price: number; // INR base price (0 = free resource)
  currency: 'INR' | 'USD';
  compareAtPrice?: number;
  media: { type: 'image' | 'video'; url: string; alt?: string }[];
  tags: string[];
  visibility: ProductVisibility;
  isFeatured?: boolean;
  isTrending?: boolean;
  createdAt: string;
  updatedAt: string;
  version: string;
  licence: string;
  requirements?: string;
  documentationUrl?: string;
  deliveryMethod: 'Instant download' | 'Course access' | 'Service kickoff' | 'Git / ZIP package' | 'Membership access';
  supportInfo?: string;
  files: RevozelProductFile[];
  rating?: number;
  reviewCount?: number;
  salesCount?: number;
  systemSpecs?: ProductSystemSpecs;
  courseModules?: CourseModuleSummary[];
}

export const REVOZEL_CATEGORIES = [
  'Creator Systems',
  'AI & Automation',
  'Developer Tools',
  'Courses & Learning',
  '3D & Creative Assets',
  'Video Editing Resources',
  'Templates & Productivity',
  'Business Systems',
  'Services & Implementation',
] as const;

export type RevozelCategory = (typeof REVOZEL_CATEGORIES)[number];

export const CATEGORY_SLUG_MAP: Record<string, RevozelCategory> = {
  'creator-systems': 'Creator Systems',
  'ai-automation': 'AI & Automation',
  'developer-tools': 'Developer Tools',
  'courses-learning': 'Courses & Learning',
  '3d-creative-assets': '3D & Creative Assets',
  'video-editing-resources': 'Video Editing Resources',
  'templates-productivity': 'Templates & Productivity',
  'business-systems': 'Business Systems',
  'services-implementation': 'Services & Implementation',
};

export function categoryToSlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function slugToCategory(slug: string): RevozelCategory | undefined {
  return CATEGORY_SLUG_MAP[slug.toLowerCase()];
}

export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  system: 'Working System',
  digital_download: 'Digital Download',
  creative_asset: 'Creative Asset',
  course: 'Course',
  developer_tool: 'Developer Tool',
  service: 'Service',
  membership: 'Membership',
};

export const STORE_THEMES: Record<
  StoreThemeId,
  {
    name: string;
    description: string;
    heroBg: string;
    pageBg: string;
    cardBg: string;
    accent: string;
    accentText: string;
    border: string;
    badgeBg: string;
  }
> = {
  'editorial-ivory': {
    name: 'Editorial Ivory',
    description: 'Warm editorial canvas with Evergreen headings and Deep Teal actions.',
    heroBg: 'bg-[#F3EEE8]',
    pageBg: 'bg-[#F7F8F5]',
    cardBg: 'bg-[#FFFEFA]',
    accent: 'bg-[#17645F] hover:bg-[#124F4B]',
    accentText: 'text-[#17645F]',
    border: 'border-[#E0E2D6]',
    badgeBg: 'bg-[#E8F0E6] text-[#244C3B]',
  },
  'evergreen-studio': {
    name: 'Evergreen Studio',
    description: 'Confident deep-green showcase header with crisp ivory product cards.',
    heroBg: 'bg-[#244C3B] text-[#F3EEE8]',
    pageBg: 'bg-[#F7F8F5]',
    cardBg: 'bg-[#FFFEFA]',
    accent: 'bg-[#244C3B] hover:bg-[#193629]',
    accentText: 'text-[#244C3B]',
    border: 'border-[#CDD5C9]',
    badgeBg: 'bg-[#E5E8CE] text-[#244C3B]',
  },
  'sage-minimal': {
    name: 'Sage Minimal',
    description: 'Airy minimalist layout with subtle sage highlights for portfolios and tools.',
    heroBg: 'bg-[#E8F0E6]',
    pageBg: 'bg-[#FFFEFA]',
    cardBg: 'bg-[#F7F8F5]',
    accent: 'bg-[#17645F] hover:bg-[#124F4B]',
    accentText: 'text-[#17645F]',
    border: 'border-[#CDD5C9]',
    badgeBg: 'bg-[#F3EEE8] text-[#24352B]',
  },
};

export interface DemoOrderRecord {
  id: string;
  createdAt: string;
  buyerEmail: string;
  buyerName: string;
  mode: 'demo_test';
  status: 'demo_confirmed' | 'pending_payment' | 'refunded';
  currency: 'INR';
  totalAmount: number;
  items: {
    productId: string;
    slug: string;
    title: string;
    creatorHandle: string;
    price: number;
    offerType: 'self_install' | 'assisted_install';
    files: RevozelProductFile[];
  }[];
}
