'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';

export default function DashboardSettingsPage() {
  const [email, setEmail] = useState('support@revozel.com');
  const [currency, setCurrency] = useState('INR');
  const [gstin, setGstin] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Seller preferences saved locally (demo).');
  };

  return (
    <form onSubmit={handleSave} className="max-w-2xl space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Account</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">Settings</h1>
      </div>

      <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#24352B]">Support Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#24352B]">Default Listing Currency</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
          >
            <option value="INR">INR (₹)</option>
            <option value="USD">USD ($)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#24352B]">GSTIN (optional)</label>
          <input
            type="text"
            value={gstin}
            onChange={(e) => setGstin(e.target.value)}
            placeholder="22AAAAA0000A1Z5"
            className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm font-mono focus:border-[#17645F] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
        >
          <Save className="h-4 w-4" />
          Save Settings
        </button>
      </div>
    </form>
  );
}
