'use client';

import React, { useMemo } from 'react';
import { Users } from 'lucide-react';
import { useRevozelStore } from '@/context/RevozelStoreContext';

export default function DashboardCustomersPage() {
  const { demoOrders } = useRevozelStore();

  const customers = useMemo(() => {
    const map = new Map<string, { name: string; email: string; orders: number; spend: number }>();
    demoOrders.forEach((order) => {
      const prev = map.get(order.buyerEmail) || {
        name: order.buyerName,
        email: order.buyerEmail,
        orders: 0,
        spend: 0,
      };
      prev.orders += 1;
      prev.spend += order.totalAmount;
      map.set(order.buyerEmail, prev);
    });
    return Array.from(map.values());
  }, [demoOrders]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Buyer Directory</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">Customers</h1>
      </div>

      {customers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#CDD5C9] bg-[#FFFEFA] p-12 text-center">
          <Users className="mx-auto h-8 w-8 text-[#6B7A6E]" />
          <h2 className="mt-3 font-heading text-base font-bold text-[#24352B]">No buyers recorded yet</h2>
          <p className="mt-1 text-sm text-[#657367]">
            Customers appear automatically when test-mode checkouts or free claims are completed.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#E0E2D6] bg-[#FFFEFA]">
          <ul className="divide-y divide-[#E0E2D6] md:hidden">
            {customers.map((c) => (
              <li key={c.email} className="flex items-start justify-between gap-3 px-4 py-4">
                <div className="min-w-0">
                  <p className="font-semibold text-[#24352B]">{c.name}</p>
                  <p className="break-all text-xs text-[#657367]">{c.email}</p>
                  <p className="mt-0.5 text-xs text-[#657367]">{c.orders} demo order{c.orders === 1 ? '' : 's'}</p>
                </div>
                <span className="shrink-0 font-semibold text-[#24352B]">₹{c.spend.toLocaleString('en-IN')}</span>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-x-auto md:block"><table className="w-full text-left text-sm">
            <thead className="border-b border-[#E0E2D6] bg-[#F7F8F5] text-[11px] font-semibold uppercase tracking-wider text-[#657367]">
              <tr>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Orders</th>
                <th className="px-5 py-3 text-right">Demo Spend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E2D6]">
              {customers.map((c) => (
                <tr key={c.email}>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-[#24352B]">{c.name}</p>
                    <p className="text-xs text-[#657367]">{c.email}</p>
                  </td>
                  <td className="px-5 py-3.5">{c.orders}</td>
                  <td className="px-5 py-3.5 text-right font-semibold">
                    ₹{c.spend.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>
      )}
    </div>
  );
}
