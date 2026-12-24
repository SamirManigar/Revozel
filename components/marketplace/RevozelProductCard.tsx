'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Layers } from 'lucide-react';
import { RevozelProduct, PRODUCT_TYPE_LABELS } from '@/types/revozel';
import { cn } from '@/lib/utils';

interface RevozelProductCardProps {
  product: RevozelProduct;
  creatorName?: string;
  creatorAvatar?: string;
  layout?: 'grid' | 'compact';
  className?: string;
}

export function RevozelProductCard({
  product,
  creatorName,
  creatorAvatar,
  layout = 'grid',
  className,
}: RevozelProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const cover = product.media?.[0]?.url;
  const isFree = product.price === 0;
  const isSystem = product.productType === 'system';

  if (layout === 'compact') {
    return (
      <Link
        href={`/product/${product.slug}`}
        className={cn(
          'surface-card surface-card-interactive group flex items-center gap-3.5 rounded-xl p-3 active:scale-[0.99] sm:gap-4 sm:p-4',
          className
        )}
      >
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-[#F3EEE8] sm:h-24 sm:w-36">
          {cover && !imgError ? (
            <Image
              src={cover}
              alt={product.media[0]?.alt || product.title}
              fill
              sizes="160px"
              onError={() => setImgError(true)}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#E8F0E6] text-[#244C3B]">
              <Layers className="h-5 w-5 opacity-55" />
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#5B695D]">
            <span className="truncate">{PRODUCT_TYPE_LABELS[product.productType]}</span>
            <span aria-hidden="true" className="text-[#CDD5C9]">·</span>
            <span className="truncate">{product.category}</span>
          </div>
          <h3 className="truncate font-heading text-[15px] font-bold text-[#24352B] transition-colors group-hover:text-[#17645F] sm:text-base">
            {product.title}
          </h3>
          <p className="hidden text-[13px] text-[#5B695D] line-clamp-1 sm:block">
            {product.summary}
          </p>
          <div className="mt-1 flex items-center justify-between gap-2">
            <span className="truncate text-xs text-[#5B695D]">
              {creatorName || `@${product.creatorHandle}`}
            </span>
            <span
              className={cn(
                'tabular-nums shrink-0 text-sm font-bold',
                isFree ? 'text-[#17645F]' : 'text-[#24352B]'
              )}
            >
              {isFree ? 'Free' : `₹${product.price.toLocaleString('en-IN')}`}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/product/${product.slug}`}
      className={cn(
        'surface-card surface-card-interactive group flex flex-col overflow-hidden rounded-xl active:scale-[0.99]',
        className
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3EEE8]">
        {cover && !imgError ? (
          <Image
            src={cover}
            alt={product.media[0]?.alt || product.title}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 32vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#E8F0E6] text-[#244C3B]">
            <Layers className="h-7 w-7 opacity-55" />
          </div>
        )}

        {/* Single restrained type badge */}
        <span
          className={cn(
            'absolute left-3 top-3 rounded-md px-2 py-0.5 text-[11px] font-semibold tracking-tight backdrop-blur-xs',
            isSystem
              ? 'bg-[#244C3B]/92 text-[#F3EEE8]'
              : 'bg-[#FFFEFA]/92 text-[#24352B] border border-[#E0E2D6]/80'
          )}
        >
          {PRODUCT_TYPE_LABELS[product.productType]}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[11.5px] font-medium text-[#5B695D]">
          <span className="truncate">{product.category}</span>
          {product.rating && product.reviewCount ? (
            <span className="tabular-nums inline-flex shrink-0 items-center gap-1 text-[#24352B]">
              <Star className="h-3 w-3 fill-[#FF6845] text-[#FF6845]" />
              {product.rating.toFixed(1)}
            </span>
          ) : null}
        </div>

        <h3 className="mt-1.5 font-heading text-[16px] font-bold leading-snug tracking-[-0.01em] text-[#24352B] transition-colors group-hover:text-[#17645F] line-clamp-2">
          {product.title}
        </h3>

        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5B695D] line-clamp-2">
          {product.summary}
        </p>

        {/* Footer */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-[#E0E2D6]/90 pt-3">
            <div className="flex min-w-0 items-center gap-2">
              {creatorAvatar ? (
                <Image
                  src={creatorAvatar}
                  alt={creatorName || product.creatorHandle}
                  width={22}
                  height={22}
                  className="h-5.5 w-5.5 shrink-0 rounded-full object-cover ring-1 ring-[#E0E2D6]"
                />
              ) : (
                <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-[#E8F0E6] text-[10px] font-bold text-[#244C3B]">
                  {(creatorName || product.creatorHandle).charAt(0).toUpperCase()}
                </span>
              )}
              <span className="truncate text-[12.5px] font-medium text-[#5B695D]">
                {creatorName || `@${product.creatorHandle}`}
              </span>
            </div>

            <div className="flex shrink-0 items-baseline gap-1.5">
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="tabular-nums text-[11.5px] text-[#5F6E62] line-through">
                  ₹{product.compareAtPrice.toLocaleString('en-IN')}
                </span>
              )}
              <span
                className={cn(
                  'tabular-nums text-[14.5px] font-bold',
                  isFree
                    ? 'rounded-md bg-[#E8F0E6] px-2 py-0.5 text-[12.5px] text-[#17645F]'
                    : 'text-[#24352B]'
                )}
              >
                {isFree ? 'Free' : `₹${product.price.toLocaleString('en-IN')}`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
