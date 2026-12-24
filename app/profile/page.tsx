import { redirect } from 'next/navigation';

// Legacy profile route consolidated into the Revozel buyer library.
export default function ProfileRedirectPage() {
  redirect('/account');
}
