'use client';

import React from 'react';
import { useRevozelStore } from '@/context/RevozelStoreContext';

export default function AdminOrdersPage() {
  const { demoOrders } = useRevozelStore();
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#244C3B]">Orders &amp; Refunds</h1>
        <p className="mt-1 text-sm text-[#657367]">
          Test-mode orders recorded in this browser. Real refunds require payment gateway
          webhook integration.
        </p>
      </div>
      {demoOrders.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#CDD5C9] bg-[#FFFEFA] p-8 text-center text-sm text-[#657367]">
          No demo orders recorded in this session yet.
        </div>
      ) : (
        <ul className="space-y-3">
          {demoOrders.map((order) => (
            <li key={order.id} className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] px-4 py-4 sm:px-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#244C3B]">{order.id}</span>
                <span className="rounded-full bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">
                  Demo Test Order
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-[#24352B]">
                {order.buyerName}{' '}
                <span className="break-all text-xs font-normal text-[#657367]">{order.buyerEmail}</span>
              </p>
              <ul className="mt-2 space-y-1 text-xs text-[#657367]">
                {order.items.map((item) => (
                  <li key={`${order.id}-${item.productId}`} className="flex justify-between gap-3">
                    <span>
                      {item.title} · {item.offerType === 'assisted_install' ? 'Assisted setup' : 'Self-install'}
                    </span>
                    <span className="shrink-0 font-semibold text-[#24352B]">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-[#E0E2D6] pt-2.5 text-right text-sm font-bold text-[#244C3B]">
                ₹{order.totalAmount.toLocaleString('en-IN')}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
