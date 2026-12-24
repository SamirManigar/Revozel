'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Search,
  Layers,
  Workflow,
  Code2,
  GraduationCap,
  Box,
  Film,
  LayoutTemplate,
  Briefcase,
  Wrench,
  Check,
  ChevronRight,
  Star,
} from 'lucide-react';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { REVOZEL_CATEGORIES, categoryToSlug } from '@/types/revozel';
import { RevozelProductCard } from '@/components/marketplace/RevozelProductCard';
import { RevozelCreatorCard } from '@/components/marketplace/RevozelCreatorCard';
import { cn } from '@/lib/utils';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  'Creator Systems': Layers,
  'AI & Automation': Workflow,
  'Developer Tools': Code2,
  'Courses & Learning': GraduationCap,
  '3D & Creative Assets': Box,
  'Video Editing Resources': Film,
  'Templates & Productivity': LayoutTemplate,
  'Business Systems': Briefcase,
  'Services & Implementation': Wrench,
};

const HERO_QUICK_TERMS = ['YouTube OS', 'n8n', 'Next.js', 'Blender', 'Free'];

const SHOWCASE_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'specs', label: 'Tech specs' },
  { id: 'tiers', label: 'Delivery tiers' },
] as const;

type ShowcaseTab = (typeof SHOWCASE_TABS)[number]['id'];

const FEATURED_TABS = [
  { id: 'all', label: 'All' },
  { id: 'systems', label: 'Systems' },
  { id: 'dev_ai', label: 'AI & Dev' },
  { id: 'creative', label: 'Courses & Assets' },
  { id: 'free', label: 'Free' },
] as const;

type FeaturedTab = (typeof FEATURED_TABS)[number]['id'];

const PILLARS = [
  { label: 'Personal storefronts', detail: 'Custom /store/handle websites' },
  { label: 'Shared catalogue', detail: 'Edit once, publish everywhere' },
  { label: 'Documented systems', detail: 'Dependencies & API cost notes' },
  { label: 'Flexible delivery', detail: 'Self-install or assisted setup' },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Set up your storefront',
    description:
      'Choose a clean editorial theme, add your bio, skills, portfolio work, and free resources under /store/your-handle.',
  },
  {
    step: '02',
    title: 'Publish each product once',
    description:
      'A single product record powers your personal store, central marketplace search, and direct checkout URL.',
  },
  {
    step: '03',
    title: 'Sell DIY or assisted setup',
    description:
      'Ship instant downloads for self-starters alongside scoped paid installation for teams that want hands-on delivery.',
  },
];

export function RevozelHomeClient() {
  const router = useRouter();
  const { creators, getPublicProducts, getProductsByCreator } = useRevozelStore();

  const [heroQuery, setHeroQuery] = useState('');
  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTab>('overview');
  const [featuredTab, setFeaturedTab] = useState<FeaturedTab>('all');

  const publicProducts = useMemo(() => getPublicProducts(), [getPublicProducts]);

  const creatorMap = useMemo(() => {
    const map = new Map<string, (typeof creators)[number]>();
    creators.forEach((c) => map.set(c.handle, c));
    return map;
  }, [creators]);

  const heroSystem = useMemo(
    () =>
      publicProducts.find((p) => p.slug === 'youtube-production-os') ||
      publicProducts.find((p) => p.productType === 'system') ||
      publicProducts[0],
    [publicProducts]
  );

  const filteredFeatured = useMemo(() => {
    switch (featuredTab) {
      case 'systems':
        return publicProducts.filter((p) => p.productType === 'system').slice(0, 6);
      case 'dev_ai':
        return publicProducts
          .filter((p) => p.category === 'AI & Automation' || p.category === 'Developer Tools')
          .slice(0, 6);
      case 'creative':
        return publicProducts
          .filter((p) => p.productType === 'course' || p.productType === 'creative_asset')
          .slice(0, 6);
      case 'free':
        return publicProducts.filter((p) => p.price === 0).slice(0, 6);
      case 'all':
      default:
        return publicProducts.slice(0, 6);
    }
  }, [publicProducts, featuredTab]);

  const featuredSystems = useMemo(
    () => publicProducts.filter((p) => p.productType === 'system').slice(0, 3),
    [publicProducts]
  );

  const featuredCreators = useMemo(() => creators.slice(0, 3), [creators]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    router.push(q ? `/marketplace?q=${encodeURIComponent(q)}` : '/marketplace');
  };

  return (
    <div className="bg-[#F7F8F5] text-[#24352B]">
      {/* 1. HERO — Calm Warm Ivory Editorial Canvas */}
      <section className="border-b border-[#E0E2D6] bg-[#F3EEE8]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Live Search */}
            <div className="lg:col-span-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#17645F]">
                Create. Showcase. Sell. Discover.
              </p>

              <h1 className="mt-4 font-heading text-[2.15rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#244C3B] sm:text-5xl lg:text-[3.4rem]">
                Everything you create. One place to grow.
              </h1>

              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#5B695D] sm:text-[17px]">
                Personal storefronts and a curated marketplace for digital products, developer
                tools, AI workflows, courses, and working business systems.
              </p>

              {/* Functional Hero Search */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-7 flex max-w-xl flex-col gap-2 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B695D]" />
                  <input
                    type="search"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search systems, tools, courses, creators..."
                    aria-label="Search marketplace"
                    className="h-12 w-full rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] pl-10 pr-4 text-sm text-[#24352B] shadow-[0_1px_2px_rgba(25,54,41,0.04)] placeholder:text-[#5F6E62] focus:border-[#17645F] focus:outline-none focus:ring-2 focus:ring-[#17645F]/20"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#17645F] px-5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#124F4B] active:scale-[0.99]"
                >
                  Explore
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              {/* Quick Search Shortcuts */}
              <div className="mt-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                <span className="shrink-0 text-[12px] font-medium text-[#5F6E62]">Popular:</span>
                {HERO_QUICK_TERMS.map((term) => (
                  <Link
                    key={term}
                    href={`/marketplace?q=${encodeURIComponent(term === 'Free' ? '' : term)}`}
                    className="inline-flex min-h-9 shrink-0 items-center rounded-full border border-[#CDD5C9] bg-[#FFFEFA]/80 px-3 py-1.5 text-[12px] font-medium text-[#24352B] transition-colors hover:border-[#789575] hover:bg-[#E8F0E6]"
                  >
                    {term}
                  </Link>
                ))}
              </div>

              {/* Secondary Seller Action */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#244C3B] underline decoration-[#789575] underline-offset-4 transition-colors hover:text-[#17645F]"
                >
                  Start your free storefront
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/store/revozel-demo"
                  className="font-medium text-[#5B695D] transition-colors hover:text-[#24352B]"
                >
                  View live demo store →
                </Link>
              </div>
            </div>

            {/* Right: Interactive Working System Inspector Card */}
            {heroSystem && (
              <div className="lg:col-span-5">
                <div className="surface-card overflow-hidden rounded-2xl">
                  {/* Real Preview Image */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#244C3B]">
                    {heroSystem.media?.[0]?.url && (
                      <Image
                        src={heroSystem.media[0].url}
                        alt={heroSystem.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#193629]/85 via-[#193629]/25 to-transparent" />
                    <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#A5C3AA]">
                          Featured Working System
                        </span>
                        <h2 className="truncate font-heading text-lg font-bold text-[#F3EEE8]">
                          {heroSystem.title}
                        </h2>
                      </div>
                      <span className="tabular-nums shrink-0 rounded-md bg-[#FFFEFA]/92 px-2 py-0.5 text-[11px] font-bold text-[#244C3B]">
                        {heroSystem.version}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Tabs */}
                  <div className="flex border-b border-[#E0E2D6] bg-[#F7F8F5] px-2 pt-2">
                    {SHOWCASE_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setShowcaseTab(tab.id)}
                        className={cn(
                          'flex-1 rounded-t-lg px-2 py-2 text-[12px] font-semibold transition-colors',
                          showcaseTab === tab.id
                            ? 'bg-[#FFFEFA] text-[#244C3B] border-x border-t border-[#E0E2D6] -mb-px'
                            : 'text-[#5B695D] hover:text-[#24352B]'
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab Panel */}
                  <div className="min-h-[152px] p-4 sm:p-5">
                    {showcaseTab === 'overview' && (
                      <div className="space-y-2.5">
                        <p className="text-[13.5px] leading-relaxed text-[#24352B]">
                          {heroSystem.systemSpecs?.problemSolved || heroSystem.summary}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[12px] text-[#5B695D]">
                          {heroSystem.rating && (
                            <span className="tabular-nums inline-flex items-center gap-1 font-medium text-[#24352B]">
                              <Star className="h-3.5 w-3.5 fill-[#FF6845] text-[#FF6845]" />
                              {heroSystem.rating.toFixed(1)} ({heroSystem.reviewCount})
                            </span>
                          )}
                          <span>{heroSystem.files.length} files included</span>
                          <span>Tested {heroSystem.systemSpecs?.lastTestedDate}</span>
                        </div>
                      </div>
                    )}

                    {showcaseTab === 'specs' && (
                      <dl className="grid grid-cols-2 gap-3 text-[12.5px]">
                        <div className="rounded-lg bg-[#F7F8F5] p-2.5">
                          <dt className="text-[#5F6E62]">Apps</dt>
                          <dd className="mt-0.5 font-semibold text-[#24352B] truncate">
                            {heroSystem.systemSpecs?.supportedApps.slice(0, 2).join(', ') || 'Notion'}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-[#F7F8F5] p-2.5">
                          <dt className="text-[#5F6E62]">API cost</dt>
                          <dd className="mt-0.5 font-semibold text-[#24352B] truncate">
                            {heroSystem.systemSpecs?.apiCosts || '₹0 / month'}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-[#F7F8F5] p-2.5">
                          <dt className="text-[#5F6E62]">Difficulty</dt>
                          <dd className="mt-0.5 font-semibold text-[#24352B]">
                            {heroSystem.systemSpecs?.setupDifficulty || 'Beginner'}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-[#F7F8F5] p-2.5">
                          <dt className="text-[#5F6E62]">Version</dt>
                          <dd className="mt-0.5 font-semibold text-[#24352B]">
                            {heroSystem.version}
                          </dd>
                        </div>
                      </dl>
                    )}

                    {showcaseTab === 'tiers' && (
                      <div className="space-y-2 text-[13px]">
                        <div className="flex items-center justify-between rounded-lg border border-[#E0E2D6] bg-[#F7F8F5] px-3 py-2.5">
                          <span className="font-semibold text-[#24352B]">Self-install package</span>
                          <span className="tabular-nums font-bold text-[#244C3B]">
                            ₹{heroSystem.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                        {heroSystem.systemSpecs?.assistedInstallAvailable &&
                          heroSystem.systemSpecs.assistedInstallPrice && (
                            <div className="flex items-center justify-between rounded-lg border border-[#CDD5C9] bg-[#E8F0E6]/65 px-3 py-2.5">
                              <div>
                                <span className="font-semibold text-[#244C3B]">Assisted setup</span>
                                <span className="ml-2 text-[11px] text-[#5B695D]">
                                  {heroSystem.systemSpecs.assistedInstallTurnaround}
                                </span>
                              </div>
                              <span className="tabular-nums font-bold text-[#244C3B]">
                                ₹
                                {(
                                  heroSystem.price + heroSystem.systemSpecs.assistedInstallPrice
                                ).toLocaleString('en-IN')}
                              </span>
                            </div>
                          )}
                      </div>
                    )}
                  </div>

                  {/* Card Action Bar */}
                  <div className="flex items-center justify-between border-t border-[#E0E2D6] bg-[#FFFEFA] px-4 py-3 sm:px-5">
                    <div className="flex items-baseline gap-2">
                      <span className="tabular-nums font-heading text-lg font-extrabold text-[#244C3B]">
                        ₹{heroSystem.price.toLocaleString('en-IN')}
                      </span>
                      {heroSystem.compareAtPrice && (
                        <span className="tabular-nums text-xs text-[#5F6E62] line-through">
                          ₹{heroSystem.compareAtPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/product/${heroSystem.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#244C3B] px-3.5 py-2 text-xs font-semibold text-[#F3EEE8] transition-colors hover:bg-[#193629]"
                    >
                      Inspect listing
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. RESTRAINED ECOSYSTEM STRIP */}
      <section className="border-b border-[#E0E2D6] bg-[#FFFEFA]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#E0E2D6]/70 lg:grid-cols-4">
          {PILLARS.map((item) => (
            <div key={item.label} className="px-4 py-4 sm:px-6 sm:py-5">
              <p className="font-heading text-[13.5px] font-bold text-[#244C3B]">{item.label}</p>
              <p className="mt-0.5 text-[12px] text-[#5B695D]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CATEGORIES INDEX (Compact on mobile, clean grid on desktop) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#244C3B] sm:text-3xl">
              Browse categories
            </h2>
            <p className="mt-1 text-sm text-[#5B695D]">
              Practical digital resources organised by outcome.
            </p>
          </div>
          <Link
            href="/marketplace"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-[#17645F] hover:text-[#124F4B] sm:inline-flex"
          >
            All categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile: horizontal snap rail of crisp pills/cards; Desktop: 3-col index */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5">
          {REVOZEL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category] || Layers;
            const count = publicProducts.filter((p) => p.category === category).length;
            return (
              <Link
                key={category}
                href={`/marketplace/${categoryToSlug(category)}`}
                className="group flex items-center gap-3 rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-3 transition-all hover:border-[#789575] hover:bg-[#E8F0E6]/40 active:scale-[0.99] sm:p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8F0E6] text-[#244C3B] transition-colors group-hover:bg-[#17645F] group-hover:text-white sm:h-10 sm:w-10">
                  <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-heading text-[13px] font-bold text-[#24352B] sm:text-[14.5px]">
                    {category}
                  </p>
                  <p className="tabular-nums text-[11.5px] text-[#5B695D]">
                    {count} {count === 1 ? 'listing' : 'listings'}
                  </p>
                </div>
                <ChevronRight className="hidden h-4 w-4 shrink-0 text-[#5F6E62] transition-transform group-hover:translate-x-0.5 group-hover:text-[#17645F] sm:block" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. FEATURED MARKETPLACE WITH INTERACTIVE FILTER TABS */}
      <section className="border-y border-[#E0E2D6] bg-[#FFFEFA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#244C3B] sm:text-3xl">
                Featured listings
              </h2>
              <p className="mt-1 text-sm text-[#5B695D]">
                Hand-picked tools, operating systems, courses, and starter kits.
              </p>
            </div>

            {/* Filter tabs: horizontal scroll on mobile */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {FEATURED_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFeaturedTab(tab.id)}
                  className={cn(
                    'shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors',
                    featuredTab === tab.id
                      ? 'bg-[#244C3B] text-[#F3EEE8]'
                      : 'border border-[#E0E2D6] bg-[#F7F8F5] text-[#5B695D] hover:border-[#CDD5C9] hover:text-[#24352B]'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filteredFeatured.map((product) => {
              const creator = creatorMap.get(product.creatorHandle);
              return (
                <RevozelProductCard
                  key={product.id}
                  product={product}
                  creatorName={creator?.storeName}
                  creatorAvatar={creator?.profileImageUrl}
                />
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 rounded-xl border border-[#CDD5C9] bg-[#F7F8F5] px-5 py-2.5 text-sm font-semibold text-[#244C3B] transition-colors hover:border-[#789575] hover:bg-[#E8F0E6]"
            >
              View all {publicProducts.length} listings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WORKING OPERATING SYSTEMS SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="rounded-2xl border border-[#CDD5C9] bg-[#E8F0E6]/70 p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#17645F]">
                Built for real workflows
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-[-0.02em] text-[#244C3B] sm:text-3xl">
                Creator &amp; agency operating systems
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#24352B]/80 sm:text-[15.5px]">
                Every system clearly documents the problem it solves, required tools, monthly API
                cost estimates, setup difficulty, last-tested date, and changelog.
              </p>
            </div>
            <div className="flex flex-col gap-2 text-[13px] font-medium text-[#24352B] lg:col-span-5 lg:items-end">
              <div className="space-y-1.5">
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#17645F]" />
                  Self-install packages for fast DIY adoption
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#17645F]" />
                  Optional assisted installation for teams
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {featuredSystems.map((product) => {
              const creator = creatorMap.get(product.creatorHandle);
              return (
                <RevozelProductCard
                  key={product.id}
                  product={product}
                  creatorName={creator?.storeName}
                  creatorAvatar={creator?.profileImageUrl}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CREATOR STOREFRONTS (Horizontal swipe on mobile, 3-col on desktop) */}
      <section className="mx-auto max-w-7xl py-10 sm:py-14">
        <div className="flex items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#244C3B] sm:text-3xl">
              Creator storefronts
            </h2>
            <p className="mt-1 text-sm text-[#5B695D]">
              Independent makers selling from their own branded Revozel websites.
            </p>
          </div>
          <Link
            href="/creators"
            className="shrink-0 text-sm font-semibold text-[#17645F] hover:text-[#124F4B]"
          >
            View all →
          </Link>
        </div>

        <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto no-scrollbar px-4 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-6 lg:px-8">
          {featuredCreators.map((creator) => (
            <div
              key={creator.id}
              className="w-[84vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <RevozelCreatorCard
                creator={creator}
                productCount={getProductsByCreator(creator.handle).length}
                className="h-full"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 7. HOW IT WORKS (Clean editorial rules, zero nested box bloat) */}
      <section className="border-t border-[#E0E2D6] bg-[#FFFEFA] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#17645F]">
              How it works
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-[-0.02em] text-[#244C3B] sm:text-3xl">
              Built to stay simple as your catalogue grows
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="border-t border-[#CDD5C9] pt-5">
                <span className="tabular-nums font-heading text-xs font-extrabold tracking-[0.14em] text-[#17645F]">
                  {item.step}
                </span>
                <h3 className="mt-2.5 font-heading text-lg font-bold text-[#244C3B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B695D]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CALM FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#244C3B] px-6 py-10 text-[#F3EEE8] sm:px-10 sm:py-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">
              Launch your Revozel storefront today
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#E5E8CE]/85 sm:text-[15px]">
              Publish free resources, digital downloads, operating systems, developer tools, and
              courses from one clean workspace.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#B43C22] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#9A331D]"
            >
              Start Your Store
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard/store"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#A5C3AA]/45 bg-[#17645F] px-5 text-sm font-semibold text-[#F3EEE8] transition-colors hover:bg-[#124F4B]"
            >
              Try Store Editor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
