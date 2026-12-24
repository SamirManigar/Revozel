import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Demo Checkout',
  description: 'Revozel test-mode checkout. No real payment is charged in demo mode.',
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
