'use client';

import React from 'react';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { ShoppingBag } from 'lucide-react';

export default function DashboardOrdersPage() {
  const { demoOrders } = useRevozelStore();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Sales &amp; Delivery</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">Orders</h1>
        <p className="mt-1 text-sm text-[#657367]">
          Demo checkout orders placed in this browser session appear here. Live orders require Supabase &amp; payment webhooks.
        </p>
      </div>

      {demoOrders.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#CDD5C9] bg-[#FFFEFA] p-12 text-center">
          <ShoppingBag className="mx-auto h-8 w-8 text-[#6B7A6E]" />
          <h2 className="mt-3 font-heading text-base font-bold text-[#24352B]">No orders yet</h2>
          <p className="mt-1 text-sm text-[#657367]">
            Complete a free download or test-mode checkout to verify the order pipeline.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#E0E2D6] bg-[#FFFEFA]">
          <ul className="divide-y divide-[#E0E2D6] md:hidden">
            {demoOrders.map((order) => (
              <li key={order.id} className="space-y-1.5 px-4 py-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#244C3B]">{order.id}</span>
                  <span className="shrink-0 font-semibold text-[#24352B]">₹{order.totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-sm font-medium text-[#24352B]">{order.buyerName}</p>
                <p className="break-all text-xs text-[#657367]">{order.buyerEmail}</p>
                <p className="text-xs text-[#24352B]">{order.items.map((i) => i.title).join(', ')}</p>
                <span className="inline-block rounded-full bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">Demo Test Order</span>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E0E2D6] bg-[#F7F8F5] text-[11px] font-semibold uppercase tracking-wider text-[#657367]">
                <tr>
                  <th className="px-5 py-3">Order ID</th>
                  <th className="px-5 py-3">Buyer</th>
                  <th className="px-5 py-3">Items</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E2D6]">
                {demoOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#244C3B]">
                      {order.id}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#24352B]">{order.buyerName}</p>
                      <p className="text-xs text-[#657367]">{order.buyerEmail}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#24352B]">
                      {order.items.map((i) => i.title).join(', ')}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">
                        Demo Test Order
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-[#24352B]">
                      ₹{order.totalAmount.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
