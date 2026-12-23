'use client';

import React from 'react';
import { BarChart3 } from 'lucide-react';
import { useRevozelStore } from '@/context/RevozelStoreContext';

export default function DashboardAnalyticsPage() {
  const { products, demoOrders } = useRevozelStore();
  const demoProducts = products.filter((p) => p.creatorHandle === 'revozel-demo');

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Performance</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">Analytics</h1>
      </div>

      <div className="rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] p-8 text-center">
        <BarChart3 className="mx-auto h-9 w-9 text-[#17645F]" />
        <h2 className="mt-3 font-heading text-lg font-bold text-[#244C3B]">
          Event analytics awaiting backend connection
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#657367]">
          Revozel intentionally avoids fabricating visitor graphs or conversion rates. Once
          Supabase event ingestion is wired, real page views, funnel drop-offs, and revenue
          trends will appear here.
        </p>
        <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4 text-left">
          <div className="rounded-lg border border-[#E0E2D6] bg-[#F7F8F5] p-4">
            <p className="text-[11px] font-semibold uppercase text-[#657367]">Active Listings</p>
            <p className="mt-1 font-heading text-xl font-bold text-[#244C3B]">{demoProducts.length}</p>
          </div>
          <div className="rounded-lg border border-[#E0E2D6] bg-[#F7F8F5] p-4">
            <p className="text-[11px] font-semibold uppercase text-[#657367]">Session Demo Orders</p>
            <p className="mt-1 font-heading text-xl font-bold text-[#244C3B]">{demoOrders.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
