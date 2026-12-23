'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const [commission, setCommission] = useState('8');
  return (
    <div className="max-w-xl space-y-5">
      <h1 className="font-heading text-2xl font-bold text-[#244C3B]">Platform Settings</h1>
      <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#24352B]">
            Default Marketplace Commission (%)
          </label>
          <input
            type="number"
            min={0}
            max={50}
            value={commission}
            onChange={(e) => setCommission(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2 text-sm"
          />
        </div>
        <button
          onClick={() => toast.success(`Commission preview set to ${commission}% (demo).`)}
          className="rounded-lg bg-[#17645F] px-4 py-2 text-sm font-semibold text-white"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}
