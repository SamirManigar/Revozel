'use client';

import React from 'react';
import toast from 'react-hot-toast';

export default function AccountSettingsPage() {
  return (
    <div className="max-w-xl rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
      <h1 className="font-heading text-2xl font-bold text-[#244C3B]">Account Settings</h1>
      <p className="text-sm text-[#657367]">
        Profile preferences and password management connect directly to Supabase Auth in production.
      </p>
      <button
        onClick={() => toast.success('Demo preferences noted.')}
        className="rounded-lg bg-[#17645F] px-4 py-2 text-sm font-semibold text-white"
      >
        Save Preferences
      </button>
    </div>
  );
}
