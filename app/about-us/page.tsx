import { redirect } from 'next/navigation';

// Legacy GetVik route consolidated into the Revozel About page.
export default function AboutUsRedirectPage() {
  redirect('/about');
}
