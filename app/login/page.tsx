'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { Loader2, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { RevozelLogo } from '@/components/brand/RevozelLogo';
import { createClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export default function LoginPage() {
  const router = useRouter();
  const supabaseConfigured = isSupabaseConfigured();
  const [email, setEmail] = useState(supabaseConfigured ? '' : 'demo@revozel.com');
  const [password, setPassword] = useState(supabaseConfigured ? '' : 'password');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (supabaseConfigured) {
        const supabase = createClient();
        const { error } = await supabase!.auth.signInWithPassword({ email, password });
        if (error) {
          toast.error(error.message);
        } else {
          toast.success('Signed in to Revozel.');
          const next = new URLSearchParams(window.location.search).get('next');
          router.push(next && next.startsWith('/') ? next : '/dashboard');
          router.refresh();
        }
        return;
      }
      const res = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });
      if (res?.error) {
        toast.error('Invalid demo credentials. Use password "password".');
      } else {
        toast.success('Signed in to Revozel demo workspace.');
        if (email.toLowerCase() === 'admin@revozel.com') {
          router.push('/admin');
        } else if (email.toLowerCase() === 'buyer@revozel.com') {
          router.push('/account');
        } else {
          router.push('/dashboard');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3EEE8] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#CDD5C9] bg-[#FFFEFA] p-8 shadow-sm">
        <Link href="/" className="inline-block">
          <RevozelLogo size="md" />
        </Link>
        <h1 className="mt-6 font-heading text-2xl font-extrabold text-[#244C3B]">
          Log in to Revozel
        </h1>
        <p className="mt-1.5 text-sm text-[#657367]">
          {supabaseConfigured ? 'Sign in with your Revozel account.' : 'Demo credentials are active until Supabase Auth environment variables are connected.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#24352B]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-[#24352B]">Password</label>
              <Link href="/forgot-password" className="text-xs font-medium text-[#17645F] hover:underline">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#17645F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B] disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign in
          </button>
        </form>

        {!supabaseConfigured && (<div className="mt-6 rounded-xl border border-[#E0E2D6] bg-[#F7F8F5] p-3.5 text-xs text-[#657367]">
          <p className="font-semibold text-[#24352B] flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-[#17645F]" />
            Demo Accounts (password: <code>password</code>)
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['demo@revozel.com', 'buyer@revozel.com', 'admin@revozel.com'].map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => {
                  setEmail(acc);
                  setPassword('password');
                }}
                className="rounded border border-[#CDD5C9] bg-[#FFFEFA] px-2 py-1 text-[11px] font-medium text-[#244C3B] hover:bg-[#E8F0E6]"
              >
                {acc.split('@')[0]}
              </button>
            ))}
          </div>
        </div>)}

        <p className="mt-6 text-center text-xs text-[#657367]">
          New to Revozel?{' '}
          <Link href="/register" className="font-semibold text-[#17645F] hover:underline">
            Start your store
          </Link>
        </p>
      </div>
    </div>
  );
}
