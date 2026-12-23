import { redirect } from 'next/navigation';

export default async function CreatorHandleRedirect({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  redirect(`/store/${handle}`);
}
