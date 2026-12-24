import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Log in', description: 'Log in to your Revozel demo account.', robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
