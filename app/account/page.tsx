'use client';

import React from 'react';
import Link from 'next/link';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { ArrowRight } from 'lucide-react';

export default function AccountOverviewPage() {
  const { demoOrders } = useRevozelStore();
  const downloadsCount = demoOrders.reduce((acc, o) => acc + o.items.length, 0);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Buyer Library</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">My Account</h1>
        <p className="mt-1 text-sm text-[#657367]">
          Access free resources and demo-purchased items recorded in this browser session.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/account/orders"
          className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5 hover:border-[#789575]"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-[#657367]">Orders</p>
          <p className="mt-2 font-heading text-3xl font-extrabold text-[#244C3B]">{demoOrders.length}</p>
          <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#17645F]">
            View orders <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
        <Link
          href="/account/downloads"
          className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5 hover:border-[#789575]"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-[#657367]">Entitled Items</p>
          <p className="mt-2 font-heading text-3xl font-extrabold text-[#244C3B]">{downloadsCount}</p>
          <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#17645F]">
            Open downloads <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
      </div>
    </div>
  );
}
