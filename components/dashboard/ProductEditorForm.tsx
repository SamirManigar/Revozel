'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import {
  REVOZEL_CATEGORIES,
  PRODUCT_TYPE_LABELS,
  ProductType,
  ProductVisibility,
  RevozelCategory,
  RevozelProduct,
} from '@/types/revozel';

interface ProductEditorFormProps {
  existing?: RevozelProduct;
}

function slugifyTitle(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function ProductEditorForm({ existing }: ProductEditorFormProps) {
  const router = useRouter();
  const { createProduct, updateProduct } = useRevozelStore();

  const [title, setTitle] = useState(existing?.title || '');
  const [slug, setSlug] = useState(existing?.slug || '');
  const [summary, setSummary] = useState(existing?.summary || '');
  const [description, setDescription] = useState(existing?.description || '');
  const [category, setCategory] = useState<RevozelCategory>(existing?.category || 'Creator Systems');
  const [productType, setProductType] = useState<ProductType>(existing?.productType || 'system');
  const [price, setPrice] = useState(String(existing?.price ?? 999));
  const [visibility, setVisibility] = useState<ProductVisibility>(existing?.visibility || 'published_listed');
  const [version, setVersion] = useState(existing?.version || 'v1.0.0');
  const [licence, setLicence] = useState(existing?.licence || 'Personal & Commercial Single-Seat Licence');
  const [imageUrl, setImageUrl] = useState(
    existing?.media?.[0]?.url ||
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  );
  const [tagsText, setTagsText] = useState(existing?.tags.join(', ') || 'Creator, System');
  const [problemSolved, setProblemSolved] = useState(existing?.systemSpecs?.problemSolved || '');
  const [expectedResult, setExpectedResult] = useState(existing?.systemSpecs?.expectedResult || '');
  const [assistedAvailable, setAssistedAvailable] = useState(
    existing?.systemSpecs?.assistedInstallAvailable ?? false
  );
  const [assistedPrice, setAssistedPrice] = useState(
    String(existing?.systemSpecs?.assistedInstallPrice ?? 2999)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      toast.error('Please enter both a product title and summary.');
      return;
    }

    const finalSlug = (slug.trim() || slugifyTitle(title)) || `product-${Date.now()}`;
    const parsedPrice = Math.max(0, Number(price) || 0);
    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      creatorHandle: existing?.creatorHandle || 'revozel-demo',
      title: title.trim(),
      slug: finalSlug,
      summary: summary.trim(),
      description: description.trim() || summary.trim(),
      category,
      productType,
      price: parsedPrice,
      currency: 'INR' as const,
      media: [{ type: 'image' as const, url: imageUrl.trim(), alt: title.trim() }],
      tags,
      visibility,
      version: version.trim() || 'v1.0.0',
      licence: licence.trim() || 'Standard Licence',
      deliveryMethod:
        productType === 'course'
          ? ('Course access' as const)
          : productType === 'service'
          ? ('Service kickoff' as const)
          : ('Instant download' as const),
      files: existing?.files || [
        { name: `${finalSlug}-package.zip`, size: '2.4 MB', format: 'ZIP' },
      ],
      systemSpecs:
        productType === 'system' || problemSolved.trim()
          ? {
              problemSolved: problemSolved.trim() || 'Structured workflow replacement.',
              expectedResult: expectedResult.trim() || 'Clear, repeatable execution.',
              supportedApps: existing?.systemSpecs?.supportedApps || ['Notion'],
              dependencies: existing?.systemSpecs?.dependencies || ['None'],
              apiCosts: existing?.systemSpecs?.apiCosts || '₹0 / month',
              setupDifficulty: existing?.systemSpecs?.setupDifficulty || 'Beginner',
              installInstructions:
                existing?.systemSpecs?.installInstructions || 'Follow the included setup guide.',
              lastTestedDate: new Date().toISOString().split('T')[0],
              supportedVersion: version.trim() || 'v1.0.0',
              supportInfo: existing?.systemSpecs?.supportInfo || 'Email support included.',
              assistedInstallAvailable: assistedAvailable,
              assistedInstallPrice: assistedAvailable ? Number(assistedPrice) || 2999 : undefined,
              assistedInstallTurnaround: '3–5 business days',
              changelog: existing?.systemSpecs?.changelog || [
                {
                  version: version.trim() || 'v1.0.0',
                  date: new Date().toISOString().split('T')[0],
                  notes: 'Initial release.',
                },
              ],
            }
          : undefined,
    };

    if (existing) {
      updateProduct(existing.id, payload);
      toast.success('Product updated across storefront & marketplace.');
    } else {
      createProduct(payload);
      toast.success('Product created in the shared catalogue.');
    }
    router.push('/dashboard/products');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17645F] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Products
          </Link>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#244C3B]">
            {existing ? 'Edit Listing' : 'Create Shared Listing'}
          </h1>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
        >
          <Save className="h-4 w-4" />
          {existing ? 'Save Changes' : 'Create Listing'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
            <h2 className="font-heading text-base font-bold text-[#244C3B]">Core Details</h2>
            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!existing) setSlug(slugifyTitle(e.target.value));
                }}
                placeholder="e.g., Podcast Production OS"
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="podcast-production-os"
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm font-mono focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Short Summary *</label>
              <textarea
                required
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Concise one-line value proposition for marketplace cards."
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">
                Full Description (Markdown supported)
              </label>
              <textarea
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain what is included, who it is for, and how it works."
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
            <h2 className="font-heading text-base font-bold text-[#244C3B]">
              Working System Details (optional)
            </h2>
            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Problem Solved</label>
              <textarea
                rows={2}
                value={problemSolved}
                onChange={(e) => setProblemSolved(e.target.value)}
                placeholder="What friction does this system remove?"
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Expected Result</label>
              <textarea
                rows={2}
                value={expectedResult}
                onChange={(e) => setExpectedResult(e.target.value)}
                placeholder="Clear practical outcome for the buyer."
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2.5 text-sm text-[#24352B]">
              <input
                type="checkbox"
                checked={assistedAvailable}
                onChange={(e) => setAssistedAvailable(e.target.checked)}
                className="h-4 w-4 rounded accent-[#17645F]"
              />
              Offer optional paid Assisted Installation
            </label>
            {assistedAvailable && (
              <div className="max-w-xs">
                <label className="block text-xs font-semibold text-[#24352B]">
                  Assisted Install Add-on (INR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={assistedPrice}
                  onChange={(e) => setAssistedPrice(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
            <h2 className="font-heading text-base font-bold text-[#244C3B]">Publishing &amp; Pricing</h2>
            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Visibility</label>
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value as ProductVisibility)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              >
                <option value="published_listed">Published &amp; Listed (Store + Marketplace)</option>
                <option value="published_unlisted">Published &amp; Unlisted (Direct link only)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Price (INR, 0 = Free)</label>
              <input
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as RevozelCategory)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              >
                {REVOZEL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Product Type</label>
              <select
                value={productType}
                onChange={(e) => setProductType(e.target.value as ProductType)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              >
                {(Object.keys(PRODUCT_TYPE_LABELS) as ProductType[]).map((t) => (
                  <option key={t} value={t}>
                    {PRODUCT_TYPE_LABELS[t]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Version</label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Licence</label>
              <input
                type="text"
                value={licence}
                onChange={(e) => setLicence(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Cover Image URL</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Tags (comma-separated)</label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
