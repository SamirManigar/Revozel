'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Package,
  ShoppingBag,
  Wallet,
  Eye,
  Plus,
  Store,
  RotateCcw,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { PRODUCT_TYPE_LABELS } from '@/types/revozel';

export default function DashboardOverviewPage() {
  const { products, demoOrders, resetDemoData } = useRevozelStore();

  const demoProducts = useMemo(
    () => products.filter((p) => p.creatorHandle === 'revozel-demo'),
    [products]
  );

  const publishedCount = demoProducts.filter((p) => p.visibility === 'published_listed').length;
  const draftCount = demoProducts.filter((p) => p.visibility === 'draft').length;
  const totalDemoRevenue = demoOrders.reduce((acc, o) => acc + o.totalAmount, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">
            Seller Dashboard
          </p>
          <h1 className="mt-1 font-heading text-3xl font-extrabold tracking-tight text-[#244C3B]">
            Overview
          </h1>
          <p className="mt-1 text-sm text-[#657367]">
            Manage shared listings for <code className="rounded bg-[#E8F0E6] px-1.5 py-0.5 text-xs">/store/revozel-demo</code>. Edits sync live with the marketplace.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              resetDemoData();
              toast.success('Demo catalogue restored to initial seed data.');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-3 py-2 text-xs font-semibold text-[#657367] hover:bg-[#F3EEE8] hover:text-[#24352B]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </button>
          <Link
            href="/dashboard/products/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#17645F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#124F4B]"
          >
            <Plus className="h-3.5 w-3.5" />
            Create Product
          </Link>
        </div>
      </div>

      {/* Honest Metrics Notice */}
      <div className="rounded-xl border border-[#CDD5C9] bg-[#E8F0E6]/65 px-4 py-3 text-xs text-[#24352B]">
        <strong>Honest Analytics Notice:</strong> Revenue and order counts below reflect only real
        in-browser demo checkouts created during your session. Visitor and conversion metrics
        populate once Supabase event tracking is connected.
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
          <div className="flex items-center justify-between text-[#657367]">
            <span className="text-xs font-semibold uppercase tracking-wider">Demo Revenue</span>
            <Wallet className="h-4 w-4 text-[#17645F]" />
          </div>
          <p className="mt-3 font-heading text-2xl font-extrabold text-[#244C3B]">
            ₹{totalDemoRevenue.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-[#657367]">Test-mode orders only</p>
        </div>

        <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
          <div className="flex items-center justify-between text-[#657367]">
            <span className="text-xs font-semibold uppercase tracking-wider">Demo Orders</span>
            <ShoppingBag className="h-4 w-4 text-[#17645F]" />
          </div>
          <p className="mt-3 font-heading text-2xl font-extrabold text-[#244C3B]">
            {demoOrders.length}
          </p>
          <p className="mt-1 text-xs text-[#657367]">Recorded in this browser</p>
        </div>

        <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
          <div className="flex items-center justify-between text-[#657367]">
            <span className="text-xs font-semibold uppercase tracking-wider">Store Listings</span>
            <Package className="h-4 w-4 text-[#17645F]" />
          </div>
          <p className="mt-3 font-heading text-2xl font-extrabold text-[#244C3B]">
            {demoProducts.length}
          </p>
          <p className="mt-1 text-xs text-[#657367]">
            {publishedCount} listed · {draftCount} draft
          </p>
        </div>

        <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5">
          <div className="flex items-center justify-between text-[#657367]">
            <span className="text-xs font-semibold uppercase tracking-wider">Store Visitors</span>
            <Eye className="h-4 w-4 text-[#6B7A6E]" />
          </div>
          <p className="mt-3 font-heading text-2xl font-extrabold text-[#6B7A6E]">—</p>
          <p className="mt-1 text-xs text-[#657367]">Requires analytics backend</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/dashboard/store"
          className="group flex items-center justify-between rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5 transition-colors hover:border-[#789575] hover:bg-[#E8F0E6]/40"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0E6] text-[#244C3B]">
              <Store className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-[#244C3B]">
                Customise Storefront
              </h2>
              <p className="text-xs text-[#657367]">
                Switch themes, reorder sections, toggle visibility, and update bio.
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#17645F] transition-transform group-hover:translate-x-1" />
        </Link>

        <Link
          href="/dashboard/products"
          className="group flex items-center justify-between rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-5 transition-colors hover:border-[#789575] hover:bg-[#E8F0E6]/40"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0E6] text-[#244C3B]">
              <Package className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-[#244C3B]">
                Manage Shared Catalogue
              </h2>
              <p className="text-xs text-[#657367]">
                Edit products once and control Draft, Listed, or Unlisted visibility.
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#17645F] transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Store Listings Preview Table */}
      <div className="overflow-hidden rounded-xl border border-[#E0E2D6] bg-[#FFFEFA]">
        <div className="flex items-center justify-between border-b border-[#E0E2D6] px-5 py-4">
          <h2 className="font-heading text-base font-bold text-[#244C3B]">Your Listings</h2>
          <Link href="/dashboard/products" className="inline-block px-1 py-2 text-xs font-semibold text-[#17645F] hover:underline">
            Manage all →
          </Link>
        </div>
        {/* Mobile card list */}
        <ul className="divide-y divide-[#E0E2D6] md:hidden">
          {demoProducts.map((product) => (
            <li key={product.id} className="px-4 py-3.5">
              <div className="flex items-start justify-between gap-3">
                <Link href={`/dashboard/products/${product.id}`} className="font-semibold text-[#24352B]">
                  {product.title}
                </Link>
                <span className="shrink-0 font-semibold text-[#24352B]">
                  {product.price === 0 ? 'Free' : `₹${product.price.toLocaleString('en-IN')}`}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#657367]">
                {PRODUCT_TYPE_LABELS[product.productType]} ·{' '}
                {product.visibility === 'published_listed'
                  ? 'Published · Listed'
                  : product.visibility === 'published_unlisted'
                  ? 'Published · Unlisted'
                  : 'Draft'}
              </p>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E0E2D6] bg-[#F7F8F5] text-[11px] font-semibold uppercase tracking-wider text-[#657367]">
              <tr>
                <th className="px-5 py-3">Listing</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Visibility</th>
                <th className="px-5 py-3 text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E2D6]">
              {demoProducts.map((product) => (
                <tr key={product.id} className="hover:bg-[#F7F8F5]/70">
                  <td className="px-5 py-3.5">
                    <Link
                      href={`/dashboard/products/${product.id}`}
                      className="font-semibold text-[#24352B] hover:text-[#17645F]"
                    >
                      {product.title}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#657367]">
                    {PRODUCT_TYPE_LABELS[product.productType]}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={
                        product.visibility === 'published_listed'
                          ? 'rounded-full bg-[#E8F0E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#244C3B]'
                          : product.visibility === 'published_unlisted'
                          ? 'rounded-full bg-[#E5E8CE] px-2.5 py-0.5 text-[11px] font-semibold text-[#24352B]'
                          : 'rounded-full bg-[#F3EEE8] px-2.5 py-0.5 text-[11px] font-semibold text-[#657367]'
                      }
                    >
                      {product.visibility === 'published_listed'
                        ? 'Published · Listed'
                        : product.visibility === 'published_unlisted'
                        ? 'Published · Unlisted'
                        : 'Draft'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-[#24352B]">
                    {product.price === 0 ? 'Free' : `₹${product.price.toLocaleString('en-IN')}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
