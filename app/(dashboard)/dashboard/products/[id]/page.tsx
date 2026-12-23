'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { ProductEditorForm } from '@/components/dashboard/ProductEditorForm';

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { getProductById } = useRevozelStore();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-10 text-center">
        <h1 className="font-heading text-xl font-bold text-[#244C3B]">Product not found</h1>
        <Link
          href="/dashboard/products"
          className="mt-4 inline-block rounded-lg bg-[#17645F] px-4 py-2 text-sm font-semibold text-white"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return <ProductEditorForm existing={product} />;
}
