'use client';

import React from 'react';
import { useRevozelStore } from '@/context/RevozelStoreContext';

export default function AdminOverviewPage() {
  const { creators, products, demoOrders } = useRevozelStore();
  const listed = products.filter((p) => p.visibility === 'published_listed').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-[#244C3B]">Platform Overview</h1>
        <p className="mt-1 text-sm text-[#657367]">
          Demo administrative console inspecting live shared catalogue records.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Creator Storefronts', value: creators.length },
          { label: 'Total Catalogue Records', value: products.length },
          { label: 'Published & Listed', value: listed },
          { label: 'Session Demo Orders', value: demoOrders.length },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#657367]">{stat.label}</p>
            <p className="mt-2 font-heading text-3xl font-extrabold text-[#244C3B]">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
