'use client';

import React from 'react';
import toast from 'react-hot-toast';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { ProductVisibility } from '@/types/revozel';

export default function AdminProductsPage() {
  const { products, setProductVisibility } = useRevozelStore();
  return (
    <div className="space-y-5">
      <h1 className="font-heading text-2xl font-bold text-[#244C3B]">Listing Moderation</h1>
      <div className="overflow-hidden rounded-xl border border-[#E0E2D6] bg-[#FFFEFA]">
        <ul className="divide-y divide-[#E0E2D6] md:hidden">
          {products.map((p) => (
            <li key={p.id} className="space-y-2.5 px-4 py-4">
              <div>
                <p className="font-semibold text-[#24352B]">{p.title}</p>
                <p className="mt-0.5 text-xs text-[#657367]">@{p.creatorHandle} · {p.category}</p>
              </div>
              <select
                aria-label={`Visibility for ${p.title}`}
                value={p.visibility}
                onChange={(e) => {
                  setProductVisibility(p.id, e.target.value as ProductVisibility);
                  toast.success('Visibility updated by admin.');
                }}
                className="min-h-11 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-2.5 py-2 text-xs font-medium text-[#24352B]"
              >
                <option value="published_listed">Published &amp; Listed</option>
                <option value="published_unlisted">Published &amp; Unlisted</option>
                <option value="draft">Draft</option>
              </select>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto md:block"><table className="w-full text-left text-sm">
          <thead className="border-b border-[#E0E2D6] bg-[#F7F8F5] text-[11px] font-semibold uppercase tracking-wider text-[#657367]">
            <tr>
              <th className="px-5 py-3">Listing</th>
              <th className="px-5 py-3">Creator</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Visibility</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E0E2D6]">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-5 py-3.5 font-semibold text-[#24352B]">{p.title}</td>
                <td className="px-5 py-3.5 text-xs text-[#657367]">@{p.creatorHandle}</td>
                <td className="px-5 py-3.5 text-xs text-[#657367]">{p.category}</td>
                <td className="px-5 py-3.5">
                  <select
                    value={p.visibility}
                    onChange={(e) => {
                      setProductVisibility(p.id, e.target.value as ProductVisibility);
                      toast.success('Visibility updated by admin.');
                    }}
                    aria-label={`Visibility for ${p.title}`}
                    className="min-h-10 rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-2 py-1.5 text-xs"
                  >
                    <option value="published_listed">Published &amp; Listed</option>
                    <option value="published_unlisted">Published &amp; Unlisted</option>
                    <option value="draft">Draft</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}
