'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

export default function CartPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-4 py-16">
        <div className="w-full rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-10 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0E6] text-[#244C3B]">
            <ShoppingBag className="h-6 w-6" />
          </span>
          <h1 className="mt-4 font-heading text-2xl font-bold text-[#244C3B]">Your cart is ready</h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#657367]">
            Direct product checkout is active on every listing page so you can pick between
            Self-install and Assisted installation before completing a test-mode order.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
            >
              Explore Marketplace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/account/downloads"
              className="rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-5 py-2.5 text-sm font-semibold text-[#244C3B]"
            >
              Buyer Library
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
