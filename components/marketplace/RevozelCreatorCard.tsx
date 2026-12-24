'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BadgeCheck, ArrowUpRight } from 'lucide-react';
import { RevozelCreator } from '@/types/revozel';
import { cn } from '@/lib/utils';

interface RevozelCreatorCardProps {
  creator: RevozelCreator;
  productCount: number;
  className?: string;
}

export function RevozelCreatorCard({
  creator,
  productCount,
  className,
}: RevozelCreatorCardProps) {
  return (
    <Link
      href={`/store/${creator.handle}`}
      className={cn(
        'surface-card surface-card-interactive group flex flex-col overflow-hidden rounded-xl active:scale-[0.99]',
        className
      )}
    >
      {/* Cover */}
      <div className="relative h-24 w-full overflow-hidden bg-[#E8F0E6] sm:h-28">
        {creator.coverImageUrl && (
          <Image
            src={creator.coverImageUrl}
            alt={`${creator.storeName} banner`}
            fill
            sizes="(max-width: 768px) 85vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#244C3B]/40 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 sm:px-5 sm:pb-5">
        <div className="-mt-7 flex items-end justify-between">
          <div className="relative h-14 w-14 overflow-hidden rounded-xl border-2 border-[#FFFEFA] bg-[#F3EEE8] shadow-sm sm:h-15 sm:w-15">
            <Image
              src={creator.profileImageUrl}
              alt={creator.name}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <span className="tabular-nums mb-0.5 rounded-full bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">
            {productCount} {productCount === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <h3 className="truncate font-heading text-[16px] font-bold tracking-[-0.01em] text-[#24352B] transition-colors group-hover:text-[#17645F]">
            {creator.storeName}
          </h3>
          {creator.isVerified && (
            <BadgeCheck className="h-4 w-4 shrink-0 text-[#17645F]" aria-label="Verified demo creator" />
          )}
        </div>
        <p className="text-[12px] text-[#5F6E62]">@{creator.handle}</p>

        <p className="mt-2 text-[13.5px] leading-relaxed text-[#5B695D] line-clamp-2">
          {creator.headline}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-[#E0E2D6]/90 pt-3">
            <span className="truncate text-[12px] text-[#5B695D]">
              {creator.specialties.slice(0, 2).join(' · ')}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-[#17645F]">
              Store
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
