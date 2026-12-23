'use client';

import React from 'react';
import Link from 'next/link';
import { Lock, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRevozelStore } from '@/context/RevozelStoreContext';

export default function AccountDownloadsPage() {
  const { demoOrders } = useRevozelStore();
  const items = demoOrders.flatMap((o) => o.items);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#244C3B]">Downloads</h1>
        <p className="mt-1 text-sm text-[#657367]">
          Production downloads use private Supabase Storage buckets with short-lived server-signed URLs.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#CDD5C9] bg-[#FFFEFA] p-10 text-center text-sm text-[#657367]">
          Your library is empty. Claim the{' '}
          <Link href="/product/free-storefront-launch-checklist" className="font-semibold text-[#17645F] underline">
            Free Storefront Launch Checklist
          </Link>{' '}
          to test entitlements.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={`${item.productId}-${idx}`} className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-heading text-base font-bold text-[#244C3B]">{item.title}</h2>
                  <p className="text-xs text-[#657367]">
                    {item.offerType === 'assisted_install' ? 'Assisted installation requested' : 'Self-install package'}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">
                  <Lock className="h-3 w-3" /> Demo Entitlement
                </span>
              </div>
              <div className="mt-4 space-y-2">
                {item.files.map((f) => (
                  <div key={f.name} className="flex items-center justify-between rounded-lg border border-[#E0E2D6] bg-[#F7F8F5] px-3 py-2 text-xs">
                    <span className="font-medium text-[#24352B]">{f.name} ({f.size})</span>
                    <button
                      onClick={() =>
                        toast('Signed download URL generation activates once Supabase Storage is configured.')
                      }
                      className="inline-flex items-center gap-1 font-semibold text-[#17645F] hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" /> Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
