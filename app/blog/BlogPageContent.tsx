'use client';

import React, { useMemo, useState } from 'react';
import type { BlogPost } from '@/types/blog';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { RevozelBlogCard } from '@/components/blog/RevozelBlogCard';
import { cn } from '@/lib/utils';

interface BlogPageContentProps {
  initialPosts: BlogPost[];
  categories: string[];
  tags: string[];
}

export default function BlogPageContent({ initialPosts, categories }: BlogPageContentProps) {
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialPosts.filter((post) => {
      if (category && post.category !== category) return false;
      if (q && !`${post.title} ${post.excerpt}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [initialPosts, category, search]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 pb-24 sm:px-6 lg:px-8 lg:pb-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Blog</p>
        <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#244C3B]">
          Creator commerce, explained plainly
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#657367]">
          Notes on storefronts, digital products, UPI, payouts, and building Revozel in the open.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
            className="min-h-11 w-full max-w-md rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-3.5 py-2.5 text-sm text-[#24352B] focus:border-[#17645F] focus:outline-none focus:ring-2 focus:ring-[#17645F]/20"
          />
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
            {['', ...categories].map((c) => (
              <button
                key={c || 'all'}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={cn(
                  'min-h-10 shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors',
                  category === c
                    ? 'bg-[#244C3B] text-[#F3EEE8]'
                    : 'border border-[#CDD5C9] bg-[#FFFEFA] text-[#24352B] hover:bg-[#E8F0E6]'
                )}
              >
                {c || 'All articles'}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#CDD5C9] bg-[#FFFEFA] p-10 text-center">
            <p className="font-heading text-base font-bold text-[#244C3B]">No articles found</p>
            <p className="mt-1 text-sm text-[#657367]">Try a different search or category.</p>
            <button
              onClick={() => {
                setCategory('');
                setSearch('');
              }}
              className="mt-4 min-h-10 rounded-lg bg-[#17645F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#124F4B]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <RevozelBlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
