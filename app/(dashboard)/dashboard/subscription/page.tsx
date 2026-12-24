import { redirect } from 'next/navigation';

// Legacy subscription route consolidated into Revozel demo billing.
export default function SubscriptionRedirectPage() {
  redirect('/dashboard/billing');
}
