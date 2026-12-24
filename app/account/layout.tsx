import type { Metadata } from 'next';
import { AccountShell } from './AccountShell';

export const metadata: Metadata = {
  title: 'Buyer Library',
  description: 'Your Revozel orders, downloads, and courses.',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AccountShell>{children}</AccountShell>;
}
