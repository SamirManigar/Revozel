'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MailCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { RevozelLogo } from '@/components/brand/RevozelLogo';
import { createClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      const { error } = await supabase!.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
      });
      if (error) { toast.error(error.message); return; }
      setSent(true);
      toast.success('Password reset email sent.');
      return;
    }
    setSent(true);
    toast.success('Demo mode: password reset email simulated.');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3EEE8] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#CDD5C9] bg-[#FFFEFA] p-8 shadow-sm">
        <Link href="/" className="inline-block">
          <RevozelLogo size="md" />
        </Link>

        {sent ? (
          <div className="mt-6 space-y-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F0E6] text-[#17645F]">
              <MailCheck className="h-5 w-5" />
            </span>
            <h1 className="font-heading text-2xl font-extrabold text-[#244C3B]">
              Check your inbox
            </h1>
            <p className="text-sm text-[#657367]">
              A reset link will be sent to{' '}
              <strong className="text-[#24352B]">{email}</strong>.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17645F] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Log in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <h1 className="font-heading text-2xl font-extrabold text-[#244C3B]">
              Reset your password
            </h1>
            <p className="text-sm text-[#657367]">
              Enter the email linked to your Revozel account.
            </p>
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
            <button
              type="submit"
              className="w-full rounded-lg bg-[#17645F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
            >
              Send Reset Link
            </button>
            <p className="text-center text-xs text-[#657367]">
              <Link href="/login" className="font-semibold text-[#17645F] hover:underline">
                Return to Log in
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
