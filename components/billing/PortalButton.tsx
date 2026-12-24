'use client';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

export function PortalButton() {
  const [busy, setBusy] = useState(false);
  async function open() {
    setBusy(true);
    try {
      const res = await fetch('/api/paddle/portal', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        toast.error(data.error ?? 'Customer portal is not available yet.');
        return;
      }
      window.location.href = data.url;
    } catch {
      toast.error('Could not open the customer portal.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <button type="button" onClick={open} disabled={busy}
      className="rounded-lg border border-[#17645F] px-4 py-2 text-xs font-semibold text-[#17645F] hover:bg-[#E8F0E6] disabled:opacity-60">
      {busy ? 'Opening…' : 'Manage subscription'}
    </button>
  );
}
