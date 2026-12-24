'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { initializePaddle } from '@paddle/paddle-js';
import type { PlanKey } from '@/lib/paddle/plans';

/**
 * Starts Paddle Sandbox checkout for a plan. The server route verifies the
 * Supabase user and generates price + custom_data; this component only opens
 * the overlay. Checkout success NEVER grants entitlement locally — the UI
 * says "processing" until the verified webhook writes the subscription.
 */
export function PlanCheckoutButton({ plan, label, highlight }: {
  plan: PlanKey; label: string; highlight?: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const className = `mt-8 block w-full rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition-colors disabled:opacity-60 ${
    highlight ? 'bg-[#B43C22] text-white hover:bg-[#9A331D]' : 'bg-[#17645F] text-white hover:bg-[#124F4B]'
  }`;

  async function start() {
    setBusy(true);
    try {
      const res = await fetch('/api/paddle/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        toast.error('Sign in to subscribe.');
        router.push('/login?next=/pricing');
        return;
      }
      if (!res.ok) {
        toast.error(data.error ?? 'Billing is not available yet.');
        return;
      }
      const paddle = await initializePaddle({
        token: data.clientToken,
        environment: data.environment,
        eventCallback: (event) => {
          if (event.name === 'checkout.completed') {
            toast.success('Payment received — activating your plan after verified confirmation…');
            router.push('/dashboard/billing');
          }
        },
      });
      if (!paddle) {
        toast.error('Could not load Paddle checkout.');
        return;
      }
      paddle.Checkout.open({
        items: data.items,
        customer: data.customer,
        customData: data.customData,
        settings: { variant: 'one-page', displayMode: 'overlay' },
      });
    } catch {
      toast.error('Could not start checkout. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" onClick={start} disabled={busy} className={className}>
      {busy ? 'Opening checkout…' : label}
    </button>
  );
}
