'use client';

import React from 'react';
import { useRevozelStore } from '@/context/RevozelStoreContext';

export default function AdminOrdersPage() {
  const { demoOrders } = useRevozelStore();
  return (
    <div className="space-y-5">
      <h1 className="font-heading text-2xl font-bold text-[#244C3B]">Orders &amp; Refunds</h1>
      <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 text-sm text-[#657367]">
        {demoOrders.length === 0
          ? 'No demo orders recorded in this session yet.'
          : `${demoOrders.length} test-mode order(s) recorded locally. Real refunds require payment gateway webhook integration.`}
      </div>
    </div>
  );
}
