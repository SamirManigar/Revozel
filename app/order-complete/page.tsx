'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

function OrderCompleteInner() {
  const params = useSearchParams();
  const orderId = params.get('order') || 'RZ-DEMO';

  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="rounded-2xl border border-[#CDD5C9] bg-[#FFFEFA] p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F0E6] text-[#17645F]">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#17645F]">
          Test Mode Confirmation
        </p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">
          Demo Order Recorded
        </h1>
        <p className="mt-2 font-mono text-xs text-[#657367]">Reference: {orderId}</p>
        <p className="mt-4 text-sm text-[#657367]">
          No real payment was processed. The item is now visible in your local Buyer Library and
          Seller Dashboard Orders view for end-to-end testing.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/account/downloads"
            className="inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
          >
            Go to Downloads
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard/orders"
            className="rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-5 py-2.5 text-sm font-semibold text-[#244C3B]"
          >
            Seller Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderCompletePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="p-12 text-center text-sm text-[#657367]">Loading...</div>}>
          <OrderCompleteInner />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
