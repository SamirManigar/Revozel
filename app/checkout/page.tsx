'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ShieldAlert, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { useRevozelStore } from '@/context/RevozelStoreContext';

function CheckoutInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const slug = searchParams.get('product') || 'youtube-production-os';
  const offerParam = searchParams.get('offer') === 'assisted_install' ? 'assisted_install' : 'self_install';

  const { getProductBySlug, recordDemoOrder } = useRevozelStore();
  const product = getProductBySlug(slug);

  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'intl'>('upi');

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-bold text-[#244C3B]">No checkout item selected</h1>
        <Link
          href="/marketplace"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse Marketplace
        </Link>
      </div>
    );
  }

  const addon =
    offerParam === 'assisted_install' && product.systemSpecs?.assistedInstallPrice
      ? product.systemSpecs.assistedInstallPrice
      : 0;
  const total = product.price + addon;

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerEmail.trim()) {
      toast.error('Please enter your name and email.');
      return;
    }

    const order = recordDemoOrder({
      buyerName: buyerName.trim(),
      buyerEmail: buyerEmail.trim(),
      status: 'demo_confirmed',
      currency: 'INR',
      totalAmount: total,
      items: [
        {
          productId: product.id,
          slug: product.slug,
          title: product.title,
          creatorHandle: product.creatorHandle,
          price: total,
          offerType: offerParam,
          files: product.files,
        },
      ],
    });

    toast.success('Demo test order recorded (no real payment processed).');
    router.push(`/order-complete?order=${order.id}`);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href={`/product/${product.slug}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17645F] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to product
      </Link>

      <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#244C3B]">
        Demo Checkout
      </h1>

      {/* Honest Demo Notice */}
      <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#FF6845]/40 bg-[#FF6845]/10 p-4 text-sm text-[#24352B]">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B43C22]" />
        <div>
          <p className="font-bold">Test Mode Only — No Real Payment Charged</p>
          <p className="mt-0.5 text-xs text-[#24352B]/80">
            Live INR/UPI/Card/International settlements require configuring a verified payment
            provider (e.g., Razorpay / Cashfree / Stripe), server-side order verification, and
            signed idempotent webhooks. Submitting below creates a local demo record so you can
            test the Buyer Library &amp; Seller Orders flow end-to-end.
          </p>
        </div>
      </div>

      <form onSubmit={handleDemoSubmit} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
            <h2 className="font-heading text-base font-bold text-[#244C3B]">Buyer Details</h2>
            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Full Name *</label>
              <input
                type="text"
                required
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Aarav Sharma"
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#24352B]">Email Address *</label>
              <input
                type="email"
                required
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-3">
            <h2 className="font-heading text-base font-bold text-[#244C3B]">
              Payment Method Architecture (Simulated)
            </h2>
            {[
              { id: 'upi', label: 'UPI (INR)', desc: 'Planned via verified India payment gateway' },
              { id: 'card', label: 'Debit / Credit Card (INR)', desc: 'Signed webhook confirmation required' },
              { id: 'intl', label: 'International Card / Multi-currency', desc: 'Provider abstraction ready' },
            ].map((method) => (
              <label
                key={method.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#E0E2D6] bg-[#F7F8F5] p-3.5"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === method.id}
                  onChange={() => setPaymentMethod(method.id as 'upi' | 'card' | 'intl')}
                  className="accent-[#17645F]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#24352B]">{method.label}</p>
                  <p className="text-xs text-[#657367]">{method.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] p-6 space-y-4">
            <h2 className="font-heading text-base font-bold text-[#244C3B]">Order Summary</h2>
            <div className="border-b border-[#E0E2D6] pb-4 text-sm">
              <p className="font-bold text-[#24352B]">{product.title}</p>
              <p className="text-xs text-[#657367]">
                Option: {offerParam === 'assisted_install' ? 'Assisted Installation' : 'Self-install'}
              </p>
              <div className="mt-3 flex justify-between text-xs text-[#657367]">
                <span>Base listing</span>
                <span>₹{product.price.toLocaleString('en-IN')}</span>
              </div>
              {addon > 0 && (
                <div className="mt-1 flex justify-between text-xs text-[#657367]">
                  <span>Assisted setup add-on</span>
                  <span>₹{addon.toLocaleString('en-IN')}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between font-heading text-lg font-extrabold text-[#244C3B]">
              <span>Demo Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#17645F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#124F4B]"
            >
              <CheckCircle2 className="h-4 w-4" />
              Complete Demo Order (No Charge)
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#657367]">
              <Lock className="h-3 w-3" />
              Server entitlement checks required in production
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="p-12 text-center text-sm text-[#657367]">Loading checkout...</div>}>
          <CheckoutInner />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
