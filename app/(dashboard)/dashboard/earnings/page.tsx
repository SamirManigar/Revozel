'use client';

import React from 'react';
import { useRevozelStore } from '@/context/RevozelStoreContext';

export default function DashboardEarningsPage() {
  const { demoOrders } = useRevozelStore();
  const gross = demoOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const platformFee = Math.round(gross * 0.08);
  const net = gross - platformFee;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Settlements</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">Earnings</h1>
        <p className="mt-1 text-sm text-[#657367]">
          No wallet or escrow funds are held in demo mode. Figures reflect local test-mode checkouts using an illustrative 8% marketplace fee.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#657367]">Gross Demo Sales</p>
          <p className="mt-2 font-heading text-2xl font-extrabold text-[#244C3B]">₹{gross.toLocaleString('en-IN')}</p>
        </div>
        <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#657367]">Est. Fee (8%)</p>
          <p className="mt-2 font-heading text-2xl font-extrabold text-[#24352B]">₹{platformFee.toLocaleString('en-IN')}</p>
        </div>
        <div className="rounded-xl border border-[#E0E2D6] bg-[#E8F0E6] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#244C3B]">Est. Seller Net</p>
          <p className="mt-2 font-heading text-2xl font-extrabold text-[#244C3B]">₹{net.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] p-6 text-sm text-[#657367]">
        Real seller payouts require a marketplace-eligible payment provider (e.g. Razorpay Route, Cashfree Easy Split, or Stripe Connect depending on merchant entity eligibility), KYC verification, and server-side signed webhook reconciliation.
      </div>
    </div>
  );
}
