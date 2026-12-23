'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { CreditCard } from 'lucide-react';

function BillingContent() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Plan &amp; Invoices</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">Billing</h1>
        <p className="mt-1 text-sm text-[#657367]">
          Your sandbox account is running on the Starter preview plan. Live subscription billing activates once payment provider credentials are configured.
        </p>
      </div>

      <div className="rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0E6] text-[#244C3B]">
              <CreditCard className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-[#24352B]">Starter Plan (Demo)</h2>
              <p className="text-xs text-[#657367]">No card on file · ₹0 / month</p>
            </div>
          </div>
          <Link
            href="/pricing"
            className="rounded-lg bg-[#17645F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#124F4B]"
          >
            View Plans
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function BillingPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[#657367]">Loading billing...</div>}>
      <BillingContent />
    </Suspense>
  );
}
