'use client';

import React from 'react';
import Link from 'next/link';
import { useRevozelStore } from '@/context/RevozelStoreContext';

export default function AdminUsersPage() {
  const { creators } = useRevozelStore();
  return (
    <div className="space-y-5">
      <h1 className="font-heading text-2xl font-bold text-[#244C3B]">Users &amp; Creators</h1>
      <div className="overflow-hidden rounded-xl border border-[#E0E2D6] bg-[#FFFEFA]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E0E2D6] bg-[#F7F8F5] text-[11px] font-semibold uppercase tracking-wider text-[#657367]">
            <tr>
              <th className="px-5 py-3">Creator / Store</th>
              <th className="px-5 py-3">Handle</th>
              <th className="px-5 py-3">Theme</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E0E2D6]">
            {creators.map((c) => (
              <tr key={c.id}>
                <td className="px-5 py-3.5 font-semibold text-[#24352B]">
                  <Link href={`/store/${c.handle}`} className="hover:text-[#17645F]">
                    {c.storeName}
                  </Link>
                </td>
                <td className="px-5 py-3.5 font-mono text-xs text-[#657367]">@{c.handle}</td>
                <td className="px-5 py-3.5 text-xs text-[#657367]">{c.theme}</td>
                <td className="px-5 py-3.5">
                  <span className="rounded-full bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]">
                    {c.storePublished ? 'Published' : 'Draft'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
