'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  BadgeCheck,
  ExternalLink,
  Globe,
  MapPin,
  Share2,
  Settings2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { STORE_THEMES, StoreSectionId } from '@/types/revozel';
import { RevozelProductCard } from '@/components/marketplace/RevozelProductCard';
import { cn } from '@/lib/utils';

export function CreatorStorefrontClient({ handle }: { handle: string }) {
  const { getCreatorByHandle, getProductsByCreator } = useRevozelStore();
  const creator = getCreatorByHandle(handle);

  const products = useMemo(
    () => (creator ? getProductsByCreator(creator.handle, false) : []),
    [creator, getProductsByCreator]
  );

  if (!creator) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-heading text-3xl font-bold text-[#244C3B]">Storefront not found</h1>
        <p className="mt-3 text-sm text-[#657367]">
          No creator storefront exists at <code className="rounded bg-[#E8F0E6] px-1.5 py-0.5">/store/{handle}</code>.
        </p>
        <Link
          href="/creators"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse Creators
        </Link>
      </div>
    );
  }

  const theme = STORE_THEMES[creator.theme] || STORE_THEMES['editorial-ivory'];
  const isDarkHero = creator.theme === 'evergreen-studio';

  const handleShare = async () => {
    try {
      const url = window.location.href;
      await navigator.clipboard.writeText(url);
      toast.success('Storefront link copied to clipboard.');
    } catch {
      toast.success('Share link ready in browser address bar.');
    }
  };

  const featuredProducts = products.filter(
    (p) => creator.featuredProductIds.includes(p.id) || p.isFeatured
  );
  const systems = products.filter((p) => p.productType === 'system');
  const freeResources = products.filter((p) => p.price === 0);
  const digitalProducts = products.filter(
    (p) => (p.productType === 'digital_download' || p.productType === 'creative_asset') && p.price > 0
  );
  const courses = products.filter((p) => p.productType === 'course');
  const devTools = products.filter((p) => p.productType === 'developer_tool');
  const services = products.filter((p) => p.productType === 'service');

  const hasSectionContent = (sectionId: StoreSectionId): boolean => {
    switch (sectionId) {
      case 'featured_products':
        return featuredProducts.length > 0;
      case 'systems':
        return systems.length > 0;
      case 'digital_products':
        return digitalProducts.length > 0;
      case 'free_resources':
        return freeResources.length > 0;
      case 'courses':
        return courses.length > 0;
      case 'developer_tools':
        return devTools.length > 0;
      case 'services':
        return services.length > 0;
      case 'featured_work':
        return creator.portfolio.length > 0;
      case 'about':
        return Boolean(creator.about);
      case 'testimonials':
        return creator.testimonials.length > 0;
      default:
        return false;
    }
  };

  const orderedSections = [...creator.sections]
    .filter((s) => s.visible && hasSectionContent(s.id))
    .sort((a, b) => a.order - b.order);

  const renderSection = (sectionId: StoreSectionId, label: string) => {
    switch (sectionId) {
      case 'featured_products':
        if (featuredProducts.length === 0) return null;
        return (
          <section key={sectionId} className="space-y-5">
            <div className="flex items-end justify-between border-b border-[#E0E2D6] pb-3">
              <h2 className="font-heading text-2xl font-bold text-[#244C3B]">{label}</h2>
              <span className="text-xs font-medium text-[#657367]">{featuredProducts.length} featured</span>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((p) => (
                <RevozelProductCard
                  key={p.id}
                  product={p}
                  creatorName={creator.storeName}
                  creatorAvatar={creator.profileImageUrl}
                />
              ))}
            </div>
          </section>
        );

      case 'systems':
        if (systems.length === 0) return null;
        return (
          <section key={sectionId} className="space-y-5">
            <div className="flex items-end justify-between border-b border-[#E0E2D6] pb-3">
              <h2 className="font-heading text-2xl font-bold text-[#244C3B]">{label}</h2>
              <span className="text-xs font-medium text-[#657367]">Self-install &amp; assisted options</span>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {systems.map((p) => (
                <RevozelProductCard
                  key={p.id}
                  product={p}
                  creatorName={creator.storeName}
                  creatorAvatar={creator.profileImageUrl}
                />
              ))}
            </div>
          </section>
        );

      case 'digital_products':
        if (digitalProducts.length === 0) return null;
        return (
          <section key={sectionId} className="space-y-5">
            <h2 className="border-b border-[#E0E2D6] pb-3 font-heading text-2xl font-bold text-[#244C3B]">
              {label}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {digitalProducts.map((p) => (
                <RevozelProductCard
                  key={p.id}
                  product={p}
                  creatorName={creator.storeName}
                  creatorAvatar={creator.profileImageUrl}
                />
              ))}
            </div>
          </section>
        );

      case 'free_resources':
        if (freeResources.length === 0) return null;
        return (
          <section key={sectionId} className="rounded-2xl border border-[#CDD5C9] bg-[#E8F0E6]/65 p-6 sm:p-8 space-y-5">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#17645F]">
                Open Resources
              </span>
              <h2 className="font-heading text-2xl font-bold text-[#244C3B]">{label}</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {freeResources.map((p) => (
                <RevozelProductCard
                  key={p.id}
                  product={p}
                  creatorName={creator.storeName}
                  creatorAvatar={creator.profileImageUrl}
                />
              ))}
            </div>
          </section>
        );

      case 'courses':
        if (courses.length === 0) return null;
        return (
          <section key={sectionId} className="space-y-5">
            <h2 className="border-b border-[#E0E2D6] pb-3 font-heading text-2xl font-bold text-[#244C3B]">
              {label}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((p) => (
                <RevozelProductCard
                  key={p.id}
                  product={p}
                  creatorName={creator.storeName}
                  creatorAvatar={creator.profileImageUrl}
                />
              ))}
            </div>
          </section>
        );

      case 'developer_tools':
        if (devTools.length === 0) return null;
        return (
          <section key={sectionId} className="space-y-5">
            <h2 className="border-b border-[#E0E2D6] pb-3 font-heading text-2xl font-bold text-[#244C3B]">
              {label}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {devTools.map((p) => (
                <RevozelProductCard
                  key={p.id}
                  product={p}
                  creatorName={creator.storeName}
                  creatorAvatar={creator.profileImageUrl}
                />
              ))}
            </div>
          </section>
        );

      case 'services':
        if (services.length === 0) return null;
        return (
          <section key={sectionId} className="space-y-5">
            <h2 className="border-b border-[#E0E2D6] pb-3 font-heading text-2xl font-bold text-[#244C3B]">
              {label}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((p) => (
                <RevozelProductCard
                  key={p.id}
                  product={p}
                  creatorName={creator.storeName}
                  creatorAvatar={creator.profileImageUrl}
                />
              ))}
            </div>
          </section>
        );

      case 'featured_work':
        if (creator.portfolio.length === 0) return null;
        return (
          <section key={sectionId} className="space-y-5">
            <h2 className="border-b border-[#E0E2D6] pb-3 font-heading text-2xl font-bold text-[#244C3B]">
              {label}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {creator.portfolio.map((item) => (
                <div
                  key={item.id}
                  className={cn('overflow-hidden rounded-xl border', theme.border, theme.cardBg)}
                >
                  <div className="relative aspect-[16/9] w-full bg-[#F3EEE8]">
                    <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                    <span className="absolute left-3 top-3 rounded-md bg-[#244C3B]/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#F3EEE8]">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-bold text-[#24352B]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#657367]">{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'about':
        return (
          <section
            key={sectionId}
            className={cn('rounded-2xl border p-6 sm:p-8', theme.border, theme.cardBg)}
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="font-heading text-2xl font-bold text-[#244C3B]">
                  About {creator.storeName}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#24352B]/85 sm:text-base">
                  {creator.about}
                </p>
              </div>
              <div className="lg:col-span-4 space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#657367]">
                    Skills &amp; Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {creator.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-[#E8F0E6] px-2.5 py-1 text-xs font-medium text-[#244C3B]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#657367]">
                    Specialties
                  </p>
                  <p className="mt-1 text-sm text-[#24352B]">{creator.specialties.join(' · ')}</p>
                </div>
              </div>
            </div>
          </section>
        );

      case 'testimonials':
        if (creator.testimonials.length === 0) return null;
        return (
          <section key={sectionId} className="space-y-5">
            <h2 className="border-b border-[#E0E2D6] pb-3 font-heading text-2xl font-bold text-[#244C3B]">
              {label}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {creator.testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className={cn('rounded-xl border p-6', theme.border, theme.cardBg)}
                >
                  <p className="text-sm leading-relaxed text-[#24352B] sm:text-base">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-xs">
                    <span className="font-bold text-[#244C3B]">{t.author}</span>
                    <span className="text-[#657367]"> · {t.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className={cn('min-h-screen', theme.pageBg)}>
      {/* Hero Banner */}
      <div className={cn('border-b', theme.border, theme.heroBg)}>
        <div className="relative h-44 w-full overflow-hidden sm:h-60">
          {creator.coverImageUrl && (
            <Image
              src={creator.coverImageUrl}
              alt={`${creator.storeName} cover`}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div
            className={cn(
              'absolute inset-0',
              isDarkHero
                ? 'bg-gradient-to-t from-[#244C3B] via-[#244C3B]/45 to-transparent'
                : 'bg-gradient-to-t from-[#244C3B]/55 via-transparent to-transparent'
            )}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="relative -mt-12 h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-[#FFFEFA] bg-[#F3EEE8] shadow-md sm:h-28 sm:w-28">
                <Image
                  src={creator.profileImageUrl}
                  alt={creator.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1
                    className={cn(
                      'font-heading text-2xl font-extrabold tracking-tight sm:text-3xl',
                      isDarkHero ? 'text-[#F3EEE8]' : 'text-[#244C3B]'
                    )}
                  >
                    {creator.storeName}
                  </h1>
                  {creator.isVerified && (
                    <BadgeCheck
                      className={cn('h-5 w-5', isDarkHero ? 'text-[#A5C3AA]' : 'text-[#17645F]')}
                    />
                  )}
                </div>
                <p className={cn('mt-1 max-w-2xl text-sm sm:text-base', isDarkHero ? 'text-[#E5E8CE]' : 'text-[#657367]')}>
                  {creator.headline}
                </p>
                <div className={cn('mt-2 flex flex-wrap items-center gap-4 text-xs', isDarkHero ? 'text-[#A5C3AA]' : 'text-[#657367]')}>
                  <span>@{creator.handle}</span>
                  {creator.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {creator.location}
                    </span>
                  )}
                  <span>{products.length} published listings</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {creator.socials.website && (
                <a
                  href={creator.socials.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-3 py-2 text-xs font-semibold text-[#24352B] hover:bg-[#E8F0E6]"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Website
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
              <button
                onClick={handleShare}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-[#FFFEFA] transition-colors',
                  theme.accent
                )}
              >
                <Share2 className="h-3.5 w-3.5" />
                Share
              </button>
              {creator.handle === 'revozel-demo' && (
                <Link
                  href="/dashboard/store"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-3 py-2 text-xs font-semibold text-[#244C3B] hover:bg-[#E8F0E6]"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  Edit Store
                </Link>
              )}
            </div>
          </div>

          <p className={cn('mt-5 max-w-3xl text-sm leading-relaxed', isDarkHero ? 'text-[#F3EEE8]/85' : 'text-[#24352B]/85')}>
            {creator.bio}
          </p>
        </div>
      </div>

      {/* Store Sticky Section Quick-Jump Nav */}
      {orderedSections.length > 0 && (
        <div className="sticky top-14 z-30 border-b border-[#E0E2D6] bg-[#FFFEFA]/95 backdrop-blur-md md:top-16">
          <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto no-scrollbar px-4 py-2.5 sm:px-6 lg:px-8">
            {orderedSections.map((section) => (
              <a
                key={section.id}
                href={`#section-${section.id}`}
                className="shrink-0 rounded-full border border-transparent px-3 py-1 text-[12.5px] font-medium text-[#5B695D] transition-colors hover:border-[#E0E2D6] hover:bg-[#F3EEE8] hover:text-[#244C3B]"
              >
                {section.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Store Sections */}
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-14 sm:px-6 sm:py-12 lg:px-8">
        {!creator.storePublished && (
          <div className="rounded-xl border border-[#FF6845]/40 bg-[#FF6845]/10 px-4 py-3 text-xs font-medium text-[#24352B]">
            <strong>Draft Storefront:</strong> This store is currently unpublished in the Store Editor.
          </div>
        )}

        {orderedSections.map((section) => (
          <div key={section.id} id={`section-${section.id}`} className="scroll-mt-32">
            {renderSection(section.id, section.label)}
          </div>
        ))}
      </div>
    </div>
  );
}
