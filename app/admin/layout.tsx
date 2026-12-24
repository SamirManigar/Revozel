import type { Metadata } from 'next';
import { AdminShell } from './AdminShell';

export const metadata: Metadata = {
  title: 'Admin Console',
  description: 'Revozel admin preview console for the shared catalogue.',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
