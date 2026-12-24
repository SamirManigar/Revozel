import { redirect } from 'next/navigation';

// Legacy transactions route consolidated into Revozel demo orders.
export default function TransactionsRedirectPage() {
  redirect('/dashboard/orders');
}
