'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Clock,
  FileText,
  GitBranch,
  Layers,
  Lock,
  ShieldCheck,
  ShoppingCart,
  ShoppingBag,
  Check,
  Star,
  Wrench,
  BookOpen,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';
import toast from 'react-hot-toast';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { useCart } from '@/context/CartContext';
import { PRODUCT_TYPE_LABELS, categoryToSlug } from '@/types/revozel';
import { RevozelProductCard } from '@/components/marketplace/RevozelProductCard';
import { cn } from '@/lib/utils';

export function ProductDetailClient({ slug }: { slug: string }) {
  const router = useRouter();
  const { getProductBySlug, getCreatorByHandle, getPublicProducts, recordDemoOrder } =
    useRevozelStore();

  const { addItem, getCartItem } = useCart();
  const product = getProductBySlug(slug);
  const [offerType, setOfferType] = useState<'self_install' | 'assisted_install'>('self_install');
  const [activeImage, setActiveImage] = useState(0);

  const creator = product ? getCreatorByHandle(product.creatorHandle) : undefined;

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return getPublicProducts()
      .filter(
        (p) =>
          p.id !== product.id &&
          (p.category === product.category || p.creatorHandle === product.creatorHandle)
      )
      .slice(0, 3);
  }, [product, getPublicProducts]);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="font-heading text-3xl font-bold text-[#244C3B]">Product not found</h1>
        <p className="mt-3 text-sm text-[#5B695D]">
          This listing may have been removed, switched to draft, or moved to another handle.
        </p>
        <Link
          href="/marketplace"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const specs = product.systemSpecs;
  const activePrice =
    offerType === 'assisted_install' && specs?.assistedInstallAvailable && specs.assistedInstallPrice
      ? product.price + specs.assistedInstallPrice
      : product.price;

  const isFree = activePrice === 0;
  const currentMedia = product.media?.[activeImage] || product.media?.[0];

  const handleGetProduct = () => {
    if (isFree) {
      recordDemoOrder({
        buyerEmail: 'demo-buyer@revozel.com',
        buyerName: 'Demo Buyer',
        status: 'demo_confirmed',
        currency: 'INR',
        totalAmount: 0,
        items: [
          {
            productId: product.id,
            slug: product.slug,
            title: product.title,
            creatorHandle: product.creatorHandle,
            price: 0,
            offerType: 'self_install',
            files: product.files,
          },
        ],
      });
      toast.success('Free resource added to your Buyer Library (demo).');
      router.push('/account/downloads');
      return;
    }

    const params = new URLSearchParams({
      product: product.slug,
      offer: offerType,
    });
    router.push(`/checkout?${params.toString()}`);
  };

  const cartItem = getCartItem(product.id);
  const inCartWithOffer = cartItem?.offerType === offerType;

  const handleAddToCart = () => {
    if (inCartWithOffer) {
      router.push('/cart');
      return;
    }
    const result = addItem(product, offerType);
    toast.success(
      result === 'updated'
        ? 'Cart updated with your delivery option.'
        : 'Added to cart. Keep browsing or check out when ready.'
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-28 sm:px-6 sm:py-9 lg:px-8 lg:pb-14">
      {/* Breadcrumb */}
      <nav className="mb-5 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs font-medium text-[#5B695D]">
        <Link href="/marketplace" className="shrink-0 py-1.5 hover:text-[#17645F]">
          Marketplace
        </Link>
        <span className="text-[#CDD5C9]">/</span>
        <Link
          href={`/marketplace/${categoryToSlug(product.category)}`}
          className="shrink-0 py-1.5 hover:text-[#17645F]"
        >
          {product.category}
        </Link>
        <span className="text-[#CDD5C9]">/</span>
        <span className="truncate text-[#24352B]">{product.title}</span>
      </nav>

      {/* Mobile-only Compact Title Header */}
      <div className="mb-4 lg:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#E8F0E6] px-2 py-0.5 text-[11px] font-semibold text-[#244C3B]">
            {PRODUCT_TYPE_LABELS[product.productType]}
          </span>
          <span className="rounded-md border border-[#E0E2D6] bg-[#FFFEFA] px-2 py-0.5 text-[11px] font-medium text-[#5B695D]">
            {product.version}
          </span>
        </div>
        <h1 className="mt-2 font-heading text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#244C3B]">
          {product.title}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5B695D]">{product.summary}</p>
      </div>

      {/* Draft / Unlisted Banner */}
      {product.visibility !== 'published_listed' && (
        <div className="mb-5 rounded-xl border border-[#FF6845]/40 bg-[#FF6845]/10 px-4 py-3 text-xs font-medium text-[#24352B]">
          <strong>Visibility: {product.visibility === 'draft' ? 'Draft' : 'Published & Unlisted'}.</strong>{' '}
          This listing is hidden from central marketplace search results.
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN */}
        <div className="space-y-6 lg:col-span-7 xl:col-span-8">
          {/* Media Preview */}
          <div className="surface-card overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/10] w-full bg-[#F3EEE8]">
              {currentMedia?.url ? (
                <Image
                  src={currentMedia.url}
                  alt={currentMedia.alt || product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[#244C3B]">
                  <Layers className="h-12 w-12 opacity-40" />
                </div>
              )}
            </div>

            {product.media.length > 1 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar border-t border-[#E0E2D6] p-2.5 sm:p-3">
                {product.media.map((m, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      'relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all',
                      activeImage === idx
                        ? 'border-[#17645F]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    )}
                  >
                    <Image src={m.url} alt={m.alt || `Preview ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Delivery Tier Selector (Inline before Overview) */}
          {specs?.assistedInstallAvailable && specs.assistedInstallPrice && (
            <div className="rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] p-4 lg:hidden">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B695D]">
                Delivery Option
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setOfferType('self_install')}
                  className={cn(
                    'rounded-lg border p-3 text-left transition-colors',
                    offerType === 'self_install'
                      ? 'border-[#17645F] bg-[#E8F0E6]/65'
                      : 'border-[#E0E2D6] bg-[#F7F8F5]'
                  )}
                >
                  <p className="text-xs font-bold text-[#24352B]">Self-install</p>
                  <p className="tabular-nums mt-0.5 text-sm font-extrabold text-[#244C3B]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setOfferType('assisted_install')}
                  className={cn(
                    'rounded-lg border p-3 text-left transition-colors',
                    offerType === 'assisted_install'
                      ? 'border-[#17645F] bg-[#E8F0E6]/65'
                      : 'border-[#E0E2D6] bg-[#F7F8F5]'
                  )}
                >
                  <p className="text-xs font-bold text-[#24352B]">Assisted setup</p>
                  <p className="tabular-nums mt-0.5 text-sm font-extrabold text-[#244C3B]">
                    ₹{(product.price + specs.assistedInstallPrice).toLocaleString('en-IN')}
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Overview Description */}
          <section className="rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-5 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#244C3B]">Overview</h2>
            <div className="prose prose-sm sm:prose-base mt-4 max-w-[68ch] prose-headings:font-heading prose-headings:text-[#244C3B] prose-p:text-[#24352B]/85 prose-strong:text-[#24352B] prose-li:text-[#24352B]/85 prose-a:text-[#17645F]">
              <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]}>
                {product.description}
              </ReactMarkdown>
            </div>
          </section>

          {/* Working System Specifications */}
          {specs && (
            <section className="rounded-2xl border border-[#CDD5C9] bg-[#E8F0E6]/60 p-5 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CDD5C9] pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#17645F]">
                    Working System Specs
                  </p>
                  <h2 className="font-heading text-xl font-bold text-[#244C3B]">
                    Requirements &amp; expected outcome
                  </h2>
                </div>
                <span className="rounded-full bg-[#244C3B] px-3 py-1 text-xs font-semibold text-[#F3EEE8]">
                  {specs.setupDifficulty}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B695D]">
                    Problem Solved
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#24352B]">
                    {specs.problemSolved}
                  </p>
                </div>
                <div className="rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B695D]">
                    Expected Result
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#24352B]">
                    {specs.expectedResult}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 text-xs">
                <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-4">
                  <p className="font-semibold uppercase tracking-wider text-[#5B695D]">Supported Apps</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {specs.supportedApps.map((app) => (
                      <span
                        key={app}
                        className="rounded-md bg-[#E8F0E6] px-2 py-0.5 font-medium text-[#244C3B]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-4">
                  <p className="font-semibold uppercase tracking-wider text-[#5B695D]">Dependencies</p>
                  <ul className="mt-2 space-y-1 text-[#24352B]">
                    {specs.dependencies.map((dep) => (
                      <li key={dep}>• {dep}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-4">
                  <p className="font-semibold uppercase tracking-wider text-[#5B695D]">API Costs &amp; Testing</p>
                  <p className="mt-2 font-medium text-[#24352B]">{specs.apiCosts || 'None'}</p>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-[#5B695D]">
                    <Clock className="h-3 w-3" />
                    Tested {specs.lastTestedDate}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B695D]">
                  Setup Instructions
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#24352B]">
                  {specs.installInstructions}
                </p>
              </div>

              {specs.changelog.length > 0 && (
                <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B695D]">
                    <GitBranch className="h-3.5 w-3.5" />
                    Changelog
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm">
                    {specs.changelog.map((entry) => (
                      <li key={entry.version} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                        <span className="font-mono text-xs font-bold text-[#17645F]">
                          {entry.version}
                        </span>
                        <span className="text-xs text-[#5F6E62]">{entry.date}</span>
                        <span className="text-[#24352B]">{entry.notes}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Course Curriculum */}
          {product.courseModules && product.courseModules.length > 0 && (
            <section className="rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-5 sm:p-8">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#17645F]" />
                <h2 className="font-heading text-xl font-bold text-[#244C3B]">Course Curriculum</h2>
              </div>
              <div className="mt-4 divide-y divide-[#E0E2D6] rounded-xl border border-[#E0E2D6]">
                {product.courseModules.map((mod) => (
                  <div key={mod.id} className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="font-heading text-sm font-bold text-[#24352B]">{mod.title}</p>
                      <p className="text-xs text-[#5B695D]">
                        {mod.lessonsCount} lessons · {mod.duration}
                      </p>
                    </div>
                    {mod.previewAvailable && (
                      <span className="shrink-0 rounded-full bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">
                        Preview
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT SIDEBAR */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
          {/* Desktop Purchase Card */}
          <div className="surface-card hidden rounded-2xl p-6 lg:block">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">
                {PRODUCT_TYPE_LABELS[product.productType]}
              </span>
              <span className="rounded-md border border-[#E0E2D6] bg-[#F7F8F5] px-2.5 py-0.5 text-[11px] font-medium text-[#5B695D]">
                {product.version}
              </span>
            </div>

            <h1 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#244C3B]">
              {product.title}
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-[#5B695D]">{product.summary}</p>

            {product.rating && product.reviewCount ? (
              <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#24352B]">
                <Star className="h-3.5 w-3.5 fill-[#FF6845] text-[#FF6845]" />
                <span className="tabular-nums">{product.rating.toFixed(1)}</span>
                <span className="text-[#5F6E62]">({product.reviewCount} demo reviews)</span>
              </div>
            ) : null}

            {specs?.assistedInstallAvailable && specs.assistedInstallPrice && (
              <div className="mt-5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B695D]">
                  Delivery Option
                </p>
                <button
                  type="button"
                  onClick={() => setOfferType('self_install')}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl border p-3 text-left transition-colors',
                    offerType === 'self_install'
                      ? 'border-[#17645F] bg-[#E8F0E6]/60'
                      : 'border-[#E0E2D6] bg-[#F7F8F5] hover:border-[#CDD5C9]'
                  )}
                >
                  <div>
                    <p className="text-sm font-bold text-[#24352B]">Self-install</p>
                    <p className="text-xs text-[#5B695D]">Instant files &amp; setup guide</p>
                  </div>
                  <span className="tabular-nums text-sm font-bold text-[#244C3B]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setOfferType('assisted_install')}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl border p-3 text-left transition-colors',
                    offerType === 'assisted_install'
                      ? 'border-[#17645F] bg-[#E8F0E6]/60'
                      : 'border-[#E0E2D6] bg-[#F7F8F5] hover:border-[#CDD5C9]'
                  )}
                >
                  <div>
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#24352B]">
                      <Wrench className="h-3.5 w-3.5 text-[#17645F]" />
                      Assisted setup
                    </p>
                    <p className="text-xs text-[#5B695D]">
                      {specs.assistedInstallTurnaround || '3–5 business days'}
                    </p>
                  </div>
                  <span className="tabular-nums text-sm font-bold text-[#244C3B]">
                    ₹{(product.price + specs.assistedInstallPrice).toLocaleString('en-IN')}
                  </span>
                </button>
              </div>
            )}

            <div className="mt-6 flex items-baseline gap-2.5 border-t border-[#E0E2D6] pt-5">
              <span className="tabular-nums font-heading text-3xl font-extrabold text-[#244C3B]">
                {isFree ? 'Free' : `₹${activePrice.toLocaleString('en-IN')}`}
              </span>
              {offerType === 'self_install' &&
                product.compareAtPrice &&
                product.compareAtPrice > product.price && (
                  <span className="tabular-nums text-sm text-[#5F6E62] line-through">
                    ₹{product.compareAtPrice.toLocaleString('en-IN')}
                  </span>
                )}
            </div>

            <button
              onClick={handleGetProduct}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#17645F] px-5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#124F4B] active:scale-[0.99]"
            >
              <ShoppingCart className="h-4 w-4" />
              {isFree ? 'Get Free Resource' : 'Proceed to Demo Checkout'}
            </button>

            {!isFree && (
              <button
                onClick={handleAddToCart}
                className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] px-5 text-sm font-semibold text-[#244C3B] transition-colors hover:bg-[#E8F0E6] active:scale-[0.99]"
              >
                {inCartWithOffer ? <Check className="h-4 w-4 text-[#17645F]" /> : <ShoppingBag className="h-4 w-4" />}
                {inCartWithOffer ? 'In cart · View cart' : cartItem ? 'Update cart delivery option' : 'Add to cart'}
              </button>
            )}

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#5B695D]">
              <Lock className="h-3 w-3" />
              {isFree ? 'Instant library access' : 'Test mode · No real payment charged'}
            </p>

            <dl className="mt-5 space-y-2.5 border-t border-[#E0E2D6] pt-4 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-[#5B695D]">Delivery</dt>
                <dd className="font-semibold text-[#24352B]">{product.deliveryMethod}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#5B695D]">Licence</dt>
                <dd className="text-right font-semibold text-[#24352B]">{product.licence}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#5B695D]">Updated</dt>
                <dd className="font-semibold text-[#24352B]">{product.updatedAt}</dd>
              </div>
            </dl>
          </div>

          {/* Included Files */}
          <div className="rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#244C3B]">
              <FileText className="h-3.5 w-3.5" />
              Included Files ({product.files.length})
            </h3>
            {product.files.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {product.files.map((file, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#E0E2D6] bg-[#F7F8F5] px-3 py-2 text-xs"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-medium text-[#24352B]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#17645F]" />
                      <span className="truncate">{file.name}</span>
                    </span>
                    <span className="tabular-nums shrink-0 text-[#5F6E62]">{file.size}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs text-[#5B695D]">
                Files attach when this listing is published.
              </p>
            )}
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#5B695D]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#17645F]" />
              Protected by private signed URLs in production.
            </p>
          </div>

          {/* Creator Card */}
          {creator && (
            <Link
              href={`/store/${creator.handle}`}
              className="surface-card surface-card-interactive flex items-center gap-3.5 rounded-2xl p-4"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E0E2D6]">
                <Image src={creator.profileImageUrl} alt={creator.name} fill className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B695D]">
                  Built by
                </p>
                <div className="flex items-center gap-1">
                  <p className="truncate font-heading text-sm font-bold text-[#244C3B]">
                    {creator.storeName}
                  </p>
                  {creator.isVerified && (
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#17645F]" />
                  )}
                </div>
                <p className="truncate text-xs text-[#17645F]">Visit storefront →</p>
              </div>
            </Link>
          )}
        </aside>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14 border-t border-[#E0E2D6] pt-10">
          <h2 className="font-heading text-2xl font-bold text-[#244C3B]">Related listings</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => {
              const itemCreator = getCreatorByHandle(item.creatorHandle);
              return (
                <RevozelProductCard
                  key={item.id}
                  product={item}
                  creatorName={itemCreator?.storeName}
                  creatorAvatar={itemCreator?.profileImageUrl}
                />
              );
            })}
          </div>
        </section>
      )}

      {/* Sticky Mobile Bottom Purchase Bar */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#E0E2D6] bg-[#FFFEFA]/96 px-4 pt-3 backdrop-blur-md shadow-[0_-6px_20px_rgba(25,54,41,0.08)] lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-[#5B695D]">
              {offerType === 'assisted_install' ? 'Assisted setup' : product.deliveryMethod}
            </p>
            <p className="tabular-nums font-heading text-xl font-extrabold text-[#244C3B] leading-tight">
              {isFree ? 'Free' : `₹${activePrice.toLocaleString('en-IN')}`}
            </p>
          </div>
          {!isFree && (
            <button
              onClick={handleAddToCart}
              aria-label={inCartWithOffer ? 'In cart, view cart' : 'Add to cart'}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] text-[#244C3B] active:scale-[0.98]"
            >
              {inCartWithOffer ? <Check className="h-4.5 w-4.5 text-[#17645F]" /> : <ShoppingBag className="h-4.5 w-4.5" />}
            </button>
          )}
          <button
            onClick={handleGetProduct}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#17645F] px-5 text-sm font-semibold text-white active:scale-[0.98]"
          >
            <ShoppingCart className="h-4 w-4" />
            {isFree ? 'Get Free' : 'Checkout (Demo)'}
          </button>
        </div>
      </div>
    </div>
  );
}
