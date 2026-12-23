'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { RevozelLogo } from '@/components/brand/RevozelLogo';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error('Passwords do not match.');
      return;
    }
    toast.success('Demo mode: password update simulated.');
    router.push('/login');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3EEE8] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#CDD5C9] bg-[#FFFEFA] p-8 shadow-sm">
        <Link href="/" className="inline-block">
          <RevozelLogo size="md" />
        </Link>
        <h1 className="mt-6 font-heading text-2xl font-extrabold text-[#244C3B]">
          Set a new password
        </h1>
        <p className="mt-1.5 text-sm text-[#657367]">
          Production password resets connect to Supabase Auth recovery tokens.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#24352B]">New Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#24352B]">Confirm Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-[#17645F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
