import { redirect } from 'next/navigation';

export default async function LegacyStoreProductRedirect({
  params,
}: {
  params: Promise<{ storeSlug: string; productSlug: string }>;
}) {
  const { productSlug } = await params;
  redirect(`/product/${productSlug}`);
}
