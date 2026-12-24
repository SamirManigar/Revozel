'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2, ExternalLink, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { PRODUCT_TYPE_LABELS, ProductVisibility } from '@/types/revozel';

export default function DashboardProductsPage() {
  const { products, setProductVisibility, deleteProduct } = useRevozelStore();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'my_store' | 'all'>('my_store');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (scope === 'my_store' && p.creatorHandle !== 'revozel-demo') return false;
      if (q && !`${p.title} ${p.category} ${p.slug}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, query, scope]);

  const handleVisibilityChange = (id: string, visibility: ProductVisibility) => {
    setProductVisibility(id, visibility);
    toast.success('Listing visibility updated across storefront & marketplace.');
  };

  const handleDelete = (id: string, title: string) => {
    if (!window.confirm(`Remove "${title}" from the shared catalogue? This updates the storefront and marketplace immediately.`)) return;
    deleteProduct(id);
    toast.success(`Removed "${title}" from the shared catalogue.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">
            Shared Product Catalogue
          </p>
          <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">Products</h1>
          <p className="mt-1 text-sm text-[#657367]">
            Each record powers your storefront, central marketplace, and direct URL with zero duplication.
          </p>
        </div>

        <Link
          href="/dashboard/products/new"
          className="inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
        >
          <Plus className="h-4 w-4" />
          New Product
        </Link>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#657367]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by title or category..."
            className="min-h-11 w-full rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] py-2 pl-9 pr-3 text-sm text-[#24352B] focus:border-[#17645F] focus:outline-none"
          />
        </div>

        <div className="flex rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] p-1 text-xs font-semibold">
          <button
            onClick={() => setScope('my_store')}
            className={
              scope === 'my_store'
                ? 'min-h-10 rounded-md bg-[#244C3B] px-3 py-2 text-[#F3EEE8]'
                : 'min-h-10 px-3 py-2 text-[#657367] hover:text-[#24352B]'
            }
          >
            Revozel Demo Store
          </button>
          <button
            onClick={() => setScope('all')}
            className={
              scope === 'all'
                ? 'min-h-10 rounded-md bg-[#244C3B] px-3 py-2 text-[#F3EEE8]'
                : 'min-h-10 px-3 py-2 text-[#657367] hover:text-[#24352B]'
            }
          >
            All Catalogue ({products.length})
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-[#E0E2D6] bg-[#FFFEFA]">
        {/* Mobile card list */}
        {list.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-[#657367]">No products match this filter.</p>
        ) : (
          <ul className="divide-y divide-[#E0E2D6] md:hidden">
            {list.map((product) => (
              <li key={product.id} className="space-y-3 px-4 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#24352B]">{product.title}</p>
                    <p className="mt-0.5 text-xs text-[#657367]">
                      {product.category} · {product.version} · @{product.creatorHandle}
                    </p>
                    <p className="mt-0.5 text-xs text-[#657367]">{PRODUCT_TYPE_LABELS[product.productType]}</p>
                  </div>
                  <span className="shrink-0 font-semibold text-[#24352B]">
                    {product.price === 0 ? 'Free' : `₹${product.price.toLocaleString('en-IN')}`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Visibility for ${product.title}`}
                    value={product.visibility}
                    onChange={(e) => handleVisibilityChange(product.id, e.target.value as ProductVisibility)}
                    className="min-h-11 flex-1 rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-2.5 py-2 text-xs font-medium text-[#24352B] focus:border-[#17645F] focus:outline-none"
                  >
                    <option value="draft">Draft</option>
                    <option value="published_listed">Published &amp; Listed</option>
                    <option value="published_unlisted">Published &amp; Unlisted</option>
                  </select>
                  <Link href={`/product/${product.slug}`} aria-label={`Preview ${product.title}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E0E2D6] text-[#657367]">
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                  <Link href={`/dashboard/products/${product.id}`} aria-label={`Edit ${product.title}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E0E2D6] text-[#657367]">
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <button onClick={() => handleDelete(product.id, product.title)} aria-label={`Delete ${product.title}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E0E2D6] text-[#B43C22]">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E0E2D6] bg-[#F7F8F5] text-[11px] font-semibold uppercase tracking-wider text-[#657367]">
              <tr>
                <th className="px-5 py-3">Product</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Visibility</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E2D6]">
              {list.length === 0 && (
                <tr><td colSpan={5} className="px-5 py-10 text-center text-sm text-[#657367]">No products match this filter.</td></tr>
              )}
              {list.map((product) => (
                <tr key={product.id} className="hover:bg-[#F7F8F5]/60">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#24352B]">{product.title}</p>
                    <p className="text-xs text-[#657367]">
                      {product.category} · {product.version} · @{product.creatorHandle}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-xs text-[#657367]">
                    {PRODUCT_TYPE_LABELS[product.productType]}
                  </td>
                  <td className="px-5 py-4">
                    <select
                      aria-label={`Visibility for ${product.title}`}
                      value={product.visibility}
                      onChange={(e) =>
                        handleVisibilityChange(product.id, e.target.value as ProductVisibility)
                      }
                      className="rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-2.5 py-1.5 text-xs font-medium text-[#24352B] focus:border-[#17645F] focus:outline-none"
                    >
                      <option value="draft">Draft</option>
                      <option value="published_listed">Published &amp; Listed</option>
                      <option value="published_unlisted">Published &amp; Unlisted</option>
                    </select>
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#24352B]">
                    {product.price === 0 ? 'Free' : `₹${product.price.toLocaleString('en-IN')}`}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/product/${product.slug}`}
                        title="Preview public page"
                        aria-label={`Preview ${product.title}`}
                        className="rounded-lg border border-[#E0E2D6] p-2.5 text-[#657367] hover:bg-[#E8F0E6] hover:text-[#244C3B]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/dashboard/products/${product.id}`}
                        title="Edit product"
                        aria-label={`Edit ${product.title}`}
                        className="rounded-lg border border-[#E0E2D6] p-2.5 text-[#657367] hover:bg-[#E8F0E6] hover:text-[#244C3B]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id, product.title)}
                        title="Delete product"
                        aria-label={`Delete ${product.title}`}
                        className="rounded-lg border border-[#E0E2D6] p-2.5 text-[#B43C22] hover:bg-[#FF6845]/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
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
