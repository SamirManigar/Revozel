'use client';

import React from 'react';
import Link from 'next/link';
import { useRevozelStore } from '@/context/RevozelStoreContext';

export default function AccountOrdersPage() {
  const { demoOrders } = useRevozelStore();
  return (
    <div className="space-y-5">
      <h1 className="font-heading text-2xl font-bold text-[#244C3B]">Orders</h1>
      {demoOrders.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#CDD5C9] bg-[#FFFEFA] p-10 text-center text-sm text-[#657367]">
          No orders yet. Try claiming a free resource or running a test checkout in the{' '}
          <Link href="/marketplace" className="font-semibold text-[#17645F] underline">
            Marketplace
          </Link>
          .
        </div>
      ) : (
        <div className="space-y-3">
          {demoOrders.map((order) => (
            <div key={order.id} className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#244C3B]">{order.id}</span>
                <span className="rounded-full bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">
                  Demo Test Mode
                </span>
              </div>
              <ul className="mt-3 space-y-1 text-sm text-[#24352B]">
                {order.items.map((item) => (
                  <li key={item.productId} className="flex justify-between">
                    <Link href={`/product/${item.slug}`} className="font-medium hover:text-[#17645F]">
                      {item.title}
                    </Link>
                    <span className="font-semibold">
                      {item.price === 0 ? 'Free' : `₹${item.price.toLocaleString('en-IN')}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
