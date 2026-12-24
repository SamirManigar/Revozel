'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUp, ExternalLink, Eye, EyeOff, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { STORE_THEMES, StoreThemeId } from '@/types/revozel';
import { cn } from '@/lib/utils';

export default function StoreEditorPage() {
  const { getCreatorByHandle, updateCreatorStore } = useRevozelStore();
  const creator = getCreatorByHandle('revozel-demo');

  const [storeName, setStoreName] = useState(creator?.storeName || '');
  const [headline, setHeadline] = useState(creator?.headline || '');
  const [bio, setBio] = useState(creator?.bio || '');
  const [about, setAbout] = useState(creator?.about || '');
  const [theme, setTheme] = useState<StoreThemeId>(creator?.theme || 'editorial-ivory');
  const [storePublished, setStorePublished] = useState(creator?.storePublished ?? true);
  const [seoTitle, setSeoTitle] = useState(creator?.seoTitle || '');
  const [seoDescription, setSeoDescription] = useState(creator?.seoDescription || '');
  const [sections, setSections] = useState(
    creator ? [...creator.sections].sort((a, b) => a.order - b.order) : []
  );

  if (!creator) return null;

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setSections(next.map((s, idx) => ({ ...s, order: idx + 1 })));
  };

  const toggleSection = (index: number) => {
    setSections((prev) =>
      prev.map((s, idx) => (idx === index ? { ...s, visible: !s.visible } : s))
    );
  };

  const handleSave = () => {
    updateCreatorStore('revozel-demo', {
      storeName: storeName.trim() || creator.storeName,
      headline: headline.trim(),
      bio: bio.trim(),
      about: about.trim(),
      theme,
      storePublished,
      seoTitle: seoTitle.trim(),
      seoDescription: seoDescription.trim(),
      sections,
    });
    toast.success('Storefront settings saved. Preview /store/revozel-demo to see changes.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">
            Personal Website Builder
          </p>
          <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">
            Store Editor
          </h1>
          <p className="mt-1 text-sm text-[#657367]">
            Customise appearance, section ordering, visibility, and SEO for{' '}
            <code className="rounded bg-[#E8F0E6] px-1.5 py-0.5 text-xs">/store/revozel-demo</code>.
          </p>
        </div>

        <div className="flex gap-2">
          <Link
            href="/store/revozel-demo"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-4 py-2 text-sm font-semibold text-[#244C3B] hover:bg-[#E8F0E6]"
          >
            Preview Store
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#124F4B]"
          >
            <Save className="h-4 w-4" />
            Save &amp; Publish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Profile & Themes */}
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-bold text-[#244C3B]">Brand &amp; Profile</h2>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#24352B]">
                <input
                  type="checkbox"
                  checked={storePublished}
                  onChange={(e) => setStorePublished(e.target.checked)}
                  className="h-4 w-4 accent-[#17645F]"
                />
                Storefront Published
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Store Name</label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Short Bio</label>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#24352B]">About Section</label>
              <textarea
                rows={3}
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
          </section>

          <section className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
            <h2 className="font-heading text-base font-bold text-[#244C3B]">Storefront Theme</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(Object.keys(STORE_THEMES) as StoreThemeId[]).map((id) => {
                const t = STORE_THEMES[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    className={cn(
                      'rounded-xl border p-4 text-left transition-all',
                      theme === id
                        ? 'border-[#17645F] bg-[#E8F0E6]/60 ring-1 ring-[#17645F]'
                        : 'border-[#E0E2D6] bg-[#F7F8F5] hover:border-[#CDD5C9]'
                    )}
                  >
                    <div
                      className={cn(
                        'mb-3 h-10 w-full rounded-lg border border-[#E0E2D6]',
                        t.heroBg
                      )}
                    />
                    <p className="font-heading text-sm font-bold text-[#24352B]">{t.name}</p>
                    <p className="mt-1 text-[11px] leading-snug text-[#657367]">{t.description}</p>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
            <h2 className="font-heading text-base font-bold text-[#244C3B]">SEO Metadata</h2>
            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Meta Title</label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder={`${storeName} — Revozel Storefront`}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Meta Description</label>
              <textarea
                rows={2}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
          </section>
        </div>

        {/* Right: Section Visibility & Ordering */}
        <div className="lg:col-span-5">
          <section className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6">
            <h2 className="font-heading text-base font-bold text-[#244C3B]">
              Section Order &amp; Visibility
            </h2>
            <p className="mt-1 text-xs text-[#657367]">
              Empty sections automatically hide until you add a matching product.
            </p>

            <div className="mt-4 space-y-2">
              {sections.map((section, idx) => (
                <div
                  key={section.id}
                  className={cn(
                    'flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-sm',
                    section.visible
                      ? 'border-[#CDD5C9] bg-[#F7F8F5] text-[#24352B]'
                      : 'border-[#E0E2D6] bg-[#FFFEFA] text-[#6B7A6E]'
                  )}
                >
                  <span className="font-medium truncate">{section.label}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveSection(idx, -1)}
                      disabled={idx === 0}
                      aria-label={`Move ${section.label} up`}
                      className="rounded p-1 hover:bg-[#E8F0E6] disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSection(idx, 1)}
                      disabled={idx === sections.length - 1}
                      aria-label={`Move ${section.label} down`}
                      className="rounded p-1 hover:bg-[#E8F0E6] disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSection(idx)}
                      aria-label={`Toggle ${section.label}`}
                      className="rounded p-1 hover:bg-[#E8F0E6]"
                    >
                      {section.visible ? (
                        <Eye className="h-3.5 w-3.5 text-[#17645F]" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
