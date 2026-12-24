import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Start your store', description: 'Create a Revozel creator storefront (demo registration).', robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
