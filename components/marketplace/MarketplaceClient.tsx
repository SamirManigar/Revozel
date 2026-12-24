'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  Layers,
  LayoutGrid,
  List,
} from 'lucide-react';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import {
  REVOZEL_CATEGORIES,
  PRODUCT_TYPE_LABELS,
  ProductType,
} from '@/types/revozel';
import { RevozelProductCard } from '@/components/marketplace/RevozelProductCard';
import { cn } from '@/lib/utils';

interface MarketplaceClientProps {
  initialCategory?: string;
}

type SortOption = 'featured' | 'trending' | 'newest' | 'price_asc' | 'price_desc' | 'rating';
type PriceFilter = 'all' | 'free' | 'under_1500' | '1500_3500' | 'over_3500';

const PRICE_LABELS: Record<PriceFilter, string> = {
  all: 'Any price',
  free: 'Free',
  under_1500: 'Under ₹1,500',
  '1500_3500': '₹1,500 – ₹3,500',
  over_3500: 'Above ₹3,500',
};

export function MarketplaceClient({ initialCategory = '' }: MarketplaceClientProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || searchParams.get('search') || '';

  const { creators, getPublicProducts } = useRevozelStore();
  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedType, setSelectedType] = useState<ProductType | 'all'>('all');
  const [selectedCreator, setSelectedCreator] = useState('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');
  const [sheetOpen, setSheetOpen] = useState(false);

  // Sync URL ?q= updates cleanly
  useEffect(() => {
    const q = searchParams.get('q') || searchParams.get('search') || '';
    if (q) setSearch(q);
  }, [searchParams]);

  // Lock body scroll when filter bottom sheet is open on mobile
  useEffect(() => {
    if (!sheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sheetOpen]);

  const publicProducts = useMemo(() => getPublicProducts(), [getPublicProducts]);

  const creatorMap = useMemo(() => {
    const map = new Map<string, (typeof creators)[number]>();
    creators.forEach((c) => map.set(c.handle, c));
    return map;
  }, [creators]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = publicProducts.filter((product) => {
      if (selectedCategory && product.category !== selectedCategory) return false;
      if (selectedType !== 'all' && product.productType !== selectedType) return false;
      if (selectedCreator !== 'all' && product.creatorHandle !== selectedCreator) return false;

      if (priceFilter === 'free' && product.price !== 0) return false;
      if (priceFilter === 'under_1500' && (product.price === 0 || product.price >= 1500)) return false;
      if (priceFilter === '1500_3500' && (product.price < 1500 || product.price > 3500)) return false;
      if (priceFilter === 'over_3500' && product.price <= 3500) return false;

      if (q) {
        const creatorName = creatorMap.get(product.creatorHandle)?.storeName.toLowerCase() || '';
        const haystack = [
          product.title,
          product.summary,
          product.description,
          product.category,
          creatorName,
          product.creatorHandle,
          ...product.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'trending':
        sorted.sort(
          (a, b) =>
            Number(Boolean(b.isTrending)) - Number(Boolean(a.isTrending)) ||
            (b.salesCount || 0) - (a.salesCount || 0)
        );
        break;
      case 'newest':
        sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case 'price_asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'featured':
      default:
        sorted.sort(
          (a, b) =>
            Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) ||
            Number(Boolean(b.isTrending)) - Number(Boolean(a.isTrending))
        );
        break;
    }

    return sorted;
  }, [
    publicProducts,
    search,
    selectedCategory,
    selectedType,
    selectedCreator,
    priceFilter,
    sortBy,
    creatorMap,
  ]);

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (selectedType !== 'all' ? 1 : 0) +
    (selectedCreator !== 'all' ? 1 : 0) +
    (priceFilter !== 'all' ? 1 : 0);

  const hasActiveFilters = Boolean(search) || activeFilterCount > 0 || sortBy !== 'featured';

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedType('all');
    setSelectedCreator('all');
    setPriceFilter('all');
    setSortBy('featured');
  };

  const FiltersPanel = () => (
    <div className="space-y-6">
      {/* Product Type */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5B695D]">
          Product Type
        </h3>
        <div className="mt-2.5 space-y-1">
          <button
            type="button"
            onClick={() => setSelectedType('all')}
            className={cn(
              'flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors',
              selectedType === 'all'
                ? 'bg-[#E8F0E6] font-semibold text-[#244C3B]'
                : 'text-[#5B695D] hover:bg-[#F3EEE8]/70 hover:text-[#24352B]'
            )}
          >
            <span>All types</span>
            <span className="tabular-nums text-xs">{publicProducts.length}</span>
          </button>
          {(Object.keys(PRODUCT_TYPE_LABELS) as ProductType[]).map((type) => {
            const count = publicProducts.filter((p) => p.productType === type).length;
            if (count === 0) return null;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors',
                  selectedType === type
                    ? 'bg-[#E8F0E6] font-semibold text-[#244C3B]'
                    : 'text-[#5B695D] hover:bg-[#F3EEE8]/70 hover:text-[#24352B]'
                )}
              >
                <span>{PRODUCT_TYPE_LABELS[type]}</span>
                <span className="tabular-nums text-xs">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="border-t border-[#E0E2D6] pt-5">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5B695D]">
          Price (INR)
        </h3>
        <div className="mt-2.5 space-y-1">
          {(['all', 'free', 'under_1500', '1500_3500', 'over_3500'] as PriceFilter[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setPriceFilter(id)}
              className={cn(
                'block w-full rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors',
                priceFilter === id
                  ? 'bg-[#E8F0E6] font-semibold text-[#244C3B]'
                  : 'text-[#5B695D] hover:bg-[#F3EEE8]/70 hover:text-[#24352B]'
              )}
            >
              {PRICE_LABELS[id]}
            </button>
          ))}
        </div>
      </div>

      {/* Creator */}
      <div className="border-t border-[#E0E2D6] pt-5">
        <label
          htmlFor="creator-filter"
          className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5B695D]"
        >
          Creator
        </label>
        <select
          id="creator-filter"
          value={selectedCreator}
          onChange={(e) => setSelectedCreator(e.target.value)}
          className="mt-2 h-10 w-full rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-3 text-sm text-[#24352B] focus:border-[#17645F] focus:outline-none"
        >
          <option value="all">All creators</option>
          {creators.map((creator) => (
            <option key={creator.handle} value={creator.handle}>
              {creator.storeName}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div>
      {/* Calm Editorial Header */}
      <div className="border-b border-[#E0E2D6] bg-[#F3EEE8]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#17645F]">
                Marketplace
              </p>
              <h1 className="mt-1 font-heading text-2xl font-extrabold tracking-[-0.02em] text-[#244C3B] sm:text-4xl">
                {selectedCategory || 'Digital products & systems'}
              </h1>
            </div>
            <p className="tabular-nums text-[13px] font-medium text-[#5B695D]">
              {filteredProducts.length} of {publicProducts.length} listings · Demo catalogue, test-mode checkout
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-5 flex items-center gap-2 sm:gap-3">
            <div className="relative flex-1 max-w-2xl">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B695D]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search YouTube OS, n8n, Blender, Next.js, creator..."
                className="h-11 w-full rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] pl-10 pr-9 text-sm text-[#24352B] placeholder:text-[#5F6E62] focus:border-[#17645F] focus:outline-none focus:ring-2 focus:ring-[#17645F]/20"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#5F6E62] hover:text-[#24352B]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort listings"
              className="hidden h-11 rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] px-3.5 text-sm font-medium text-[#24352B] focus:border-[#17645F] focus:outline-none sm:block"
            >
              <option value="featured">Featured</option>
              <option value="trending">Trending</option>
              <option value="newest">Newest</option>
              <option value="rating">Highest rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>

            <div className="hidden items-center rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] p-1 md:flex">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={cn(
                  'rounded-lg p-2 transition-colors',
                  viewMode === 'grid' ? 'bg-[#E8F0E6] text-[#244C3B]' : 'text-[#5B695D] hover:text-[#24352B]'
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('compact')}
                aria-label="List view"
                className={cn(
                  'rounded-lg p-2 transition-colors',
                  viewMode === 'compact' ? 'bg-[#E8F0E6] text-[#244C3B]' : 'text-[#5B695D] hover:text-[#24352B]'
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Scroll Category Rail */}
          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('')}
              className={cn(
                'inline-flex min-h-9 shrink-0 items-center rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors',
                !selectedCategory
                  ? 'bg-[#244C3B] text-[#F3EEE8]'
                  : 'border border-[#CDD5C9] bg-[#FFFEFA] text-[#5B695D] hover:border-[#789575] hover:text-[#24352B]'
              )}
            >
              All
            </button>
            {REVOZEL_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(selectedCategory === category ? '' : category)}
                className={cn(
                  'inline-flex min-h-9 shrink-0 items-center rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors',
                  selectedCategory === category
                    ? 'bg-[#244C3B] text-[#F3EEE8]'
                    : 'border border-[#CDD5C9] bg-[#FFFEFA] text-[#5B695D] hover:border-[#789575] hover:text-[#24352B]'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Filter & Sort Strip */}
      <div className="sticky top-14 z-30 flex items-center justify-between gap-2 border-b border-[#E0E2D6] bg-[#FFFEFA]/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3 text-[13px] font-semibold text-[#24352B]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#17645F]" />
          Filters
          {activeFilterCount > 0 && (
            <span className="tabular-nums flex h-5 min-w-5 items-center justify-center rounded-full bg-[#17645F] px-1 text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          aria-label="Sort results"
          className="h-9 rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-2.5 text-[13px] font-medium text-[#24352B] sm:hidden"
        >
          <option value="featured">Featured</option>
          <option value="trending">Trending</option>
          <option value="newest">Newest</option>
          <option value="rating">Top rated</option>
          <option value="price_asc">Low → High</option>
          <option value="price_desc">High → Low</option>
        </select>
      </div>

      {/* Main Layout */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory('')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0E6] px-3 py-1 text-xs font-semibold text-[#244C3B]"
              >
                {selectedCategory} <X className="h-3 w-3" />
              </button>
            )}
            {selectedType !== 'all' && (
              <button
                onClick={() => setSelectedType('all')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0E6] px-3 py-1 text-xs font-semibold text-[#244C3B]"
              >
                {PRODUCT_TYPE_LABELS[selectedType]} <X className="h-3 w-3" />
              </button>
            )}
            {priceFilter !== 'all' && (
              <button
                onClick={() => setPriceFilter('all')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0E6] px-3 py-1 text-xs font-semibold text-[#244C3B]"
              >
                {PRICE_LABELS[priceFilter]} <X className="h-3 w-3" />
              </button>
            )}
            {selectedCreator !== 'all' && (
              <button
                onClick={() => setSelectedCreator('all')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0E6] px-3 py-1 text-xs font-semibold text-[#244C3B]"
              >
                @{selectedCreator} <X className="h-3 w-3" />
              </button>
            )}
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#17645F] hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              Reset all
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-heading text-sm font-bold text-[#244C3B]">Refine</h2>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs font-semibold text-[#17645F] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>
              <FiltersPanel />
            </div>
          </aside>

          {/* Product Results */}
          <section className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CDD5C9] bg-[#FFFEFA] px-6 py-16 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0E6] text-[#244C3B]">
                  <Layers className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#24352B]">
                  No matching listings
                </h3>
                <p className="mt-1.5 max-w-sm text-sm text-[#5B695D]">
                  Try removing a filter or searching for a broader keyword.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
                >
                  Clear all filters
                </button>
              </div>
            ) : viewMode === 'compact' ? (
              <div className="space-y-3">
                {filteredProducts.map((product) => {
                  const creator = creatorMap.get(product.creatorHandle);
                  return (
                    <RevozelProductCard
                      key={product.id}
                      product={product}
                      layout="compact"
                      creatorName={creator?.storeName}
                      creatorAvatar={creator?.profileImageUrl}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => {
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
            )}
          </section>
        </div>
      </div>

      {/* Mobile Bottom Sheet Filter Drawer */}
      {sheetOpen && (
        <div className="fixed inset-0 z-[70] flex flex-col justify-end lg:hidden">
          <div
            className="flex-1 bg-[#244C3B]/40 backdrop-blur-[2px]"
            onClick={() => setSheetOpen(false)}
          />
          <div className="flex max-h-[82vh] flex-col rounded-t-2xl bg-[#FFFEFA] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E0E2D6] px-5 py-4">
              <h2 className="font-heading text-base font-bold text-[#244C3B]">Filters</h2>
              <button
                onClick={() => setSheetOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E0E2D6] text-[#24352B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FiltersPanel />
            </div>
            <div className="pb-safe grid grid-cols-2 gap-3 border-t border-[#E0E2D6] bg-[#F7F8F5] px-5 pt-3">
              <button
                type="button"
                onClick={clearFilters}
                className="h-11 rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] text-sm font-semibold text-[#24352B]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="h-11 rounded-xl bg-[#17645F] text-sm font-semibold text-white"
              >
                Show {filteredProducts.length} results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
