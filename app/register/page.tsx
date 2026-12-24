'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { RevozelLogo } from '@/components/brand/RevozelLogo';
import { createClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [password, setPassword] = useState('');
  const supabaseConfigured = isSupabaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (supabaseConfigured) {
      const supabase = createClient();
      const { data, error } = await supabase!.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
          data: { display_name: name, store_handle: handle },
        },
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      if (data.session) {
        toast.success('Account created. Welcome to Revozel.');
        router.push('/dashboard');
        router.refresh();
      } else {
        toast.success('Check your email to confirm your Revozel account.');
        router.push('/login');
      }
      return;
    }
    toast.success('Demo registration complete. Sign in with demo@revozel.com to explore Seller Studio.');
    router.push('/login');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3EEE8] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#CDD5C9] bg-[#FFFEFA] p-8 shadow-sm">
        <Link href="/" className="inline-block">
          <RevozelLogo size="md" />
        </Link>
        <h1 className="mt-6 font-heading text-2xl font-extrabold text-[#244C3B]">
          Create your Revozel store
        </h1>
        <p className="mt-1.5 text-sm text-[#657367]">
          Create. Showcase. Sell. Discover.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#24352B]">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name or studio"
              className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#24352B]">Store Handle</label>
            <div className="mt-1.5 flex overflow-hidden rounded-lg border border-[#CDD5C9] bg-[#F7F8F5]">
              <span className="flex items-center bg-[#E8F0E6] px-3 text-xs font-medium text-[#244C3B]">
                /store/
              </span>
              <input
                type="text"
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                placeholder="your-handle"
                className="flex-1 bg-transparent px-3 py-2.5 text-sm focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#24352B]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
            />
          </div>

          {supabaseConfigured && (
            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#17645F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
          >
            {supabaseConfigured ? 'Create account' : 'Continue to Demo Sign-In'}
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] text-[#6B7A6E]">
          Production account creation requires configuring Supabase Auth credentials.
        </p>

        <p className="mt-5 text-center text-xs text-[#657367]">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-[#17645F] hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
