import { redirect } from 'next/navigation';

export default async function LegacyEditProductRedirect({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  redirect(`/dashboard/products/${productId}`);
}
