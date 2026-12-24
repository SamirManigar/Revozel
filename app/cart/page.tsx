'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, ArrowRight, Trash2, Library, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { useCart, cartLinePrice, type CartOfferType } from '@/context/CartContext';
import { cn } from '@/lib/utils';

export default function CartPage() {
  const { getProductById } = useRevozelStore();
  const { items, removeItem, setOfferType, clearCart, isHydrated } = useCart();

  const lines = useMemo(
    () =>
      items.map((item) => {
        const product = getProductById(item.productId);
        const available = Boolean(product && product.visibility !== 'draft');
        return { item, product, available };
      }),
    [items, getProductById]
  );

  const availableLines = lines.filter((line) => line.available && line.product);
  const total = availableLines.reduce(
    (sum, line) => sum + cartLinePrice(line.product!, line.item.offerType),
    0
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 pb-24 sm:px-6 lg:px-8 lg:pb-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Cart</p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#244C3B] sm:text-4xl">
          Your cart
        </h1>
        <p className="mt-2 text-sm text-[#657367]">
          Prices and delivery options are read live from the shared catalogue. Checkout runs in
          test mode, so no real payment is charged.
        </p>

        {!isHydrated ? (
          <p className="mt-10 text-sm text-[#657367]">Loading your cart...</p>
        ) : lines.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-10 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0E6] text-[#244C3B]">
              <ShoppingBag className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-heading text-xl font-bold text-[#244C3B]">
              Your cart is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#657367]">
              Add a system, course, or tool from the marketplace, or open your buyer library to
              revisit past demo orders.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/marketplace"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
              >
                Explore Marketplace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/account/downloads"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-5 py-2.5 text-sm font-semibold text-[#244C3B] hover:bg-[#E8F0E6]"
              >
                <Library className="h-4 w-4" />
                Buyer Library
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <ul className="space-y-3 lg:col-span-8">
              {lines.map(({ item, product, available }) => (
                <li
                  key={item.productId}
                  className="rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-4 sm:p-5"
                >
                  {!available || !product ? (
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex gap-3">
                        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B43C22]" />
                        <div>
                          <p className="font-semibold text-[#24352B]">Listing unavailable</p>
                          <p className="mt-0.5 text-xs text-[#657367]">
                            /product/{item.slug} was removed or switched to draft, so it is
                            excluded from the total.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId)}
                        aria-label="Remove unavailable listing"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E0E2D6] text-[#B43C22] hover:bg-[#FF6845]/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-4">
                      {product.media?.[0]?.url && (
                        <Link
                          href={`/product/${product.slug}`}
                          className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-[#E8F0E6] sm:block"
                        >
                          <Image
                            src={product.media[0].url}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="112px"
                          />
                        </Link>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Link
                              href={`/product/${product.slug}`}
                              className="font-heading font-bold text-[#244C3B] hover:text-[#17645F]"
                            >
                              {product.title}
                            </Link>
                            <p className="mt-0.5 text-xs text-[#657367]">
                              {product.category} · @{product.creatorHandle}
                            </p>
                          </div>
                          <span className="tabular-nums shrink-0 font-heading font-extrabold text-[#244C3B]">
                            {cartLinePrice(product, item.offerType) === 0
                              ? 'Free'
                              : `₹${cartLinePrice(product, item.offerType).toLocaleString('en-IN')}`}
                          </span>
                        </div>

                        {product.systemSpecs?.assistedInstallAvailable &&
                        product.systemSpecs.assistedInstallPrice ? (
                          <div
                            className="mt-3 grid grid-cols-2 gap-2"
                            role="group"
                            aria-label={`Delivery option for ${product.title}`}
                          >
                            {(
                              [
                                {
                                  value: 'self_install' as CartOfferType,
                                  label: 'Self-install',
                                  price: product.price,
                                },
                                {
                                  value: 'assisted_install' as CartOfferType,
                                  label: 'Assisted setup',
                                  price: product.price + product.systemSpecs.assistedInstallPrice,
                                },
                              ]
                            ).map((option) => (
                              <button
                                key={option.value}
                                onClick={() => setOfferType(item.productId, option.value)}
                                aria-pressed={item.offerType === option.value}
                                className={cn(
                                  'min-h-11 rounded-lg border px-3 py-2 text-left text-xs transition-colors',
                                  item.offerType === option.value
                                    ? 'border-[#17645F] bg-[#E8F0E6]/70 font-bold text-[#244C3B]'
                                    : 'border-[#E0E2D6] bg-[#F7F8F5] font-medium text-[#24352B] hover:border-[#CDD5C9]'
                                )}
                              >
                                {option.label}
                                <span className="tabular-nums block font-semibold">
                                  ₹{option.price.toLocaleString('en-IN')}
                                </span>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-2 text-xs text-[#657367]">{product.deliveryMethod}</p>
                        )}

                        <button
                          onClick={() => {
                            removeItem(item.productId);
                            toast.success('Removed from cart.');
                          }}
                          className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold text-[#B43C22] hover:bg-[#FF6845]/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-[#CDD5C9] bg-[#FFFEFA] p-5 sm:p-6 lg:sticky lg:top-24">
                <h2 className="font-heading text-base font-bold text-[#244C3B]">Order summary</h2>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#657367]">
                      {availableLines.length} item{availableLines.length === 1 ? '' : 's'}
                    </dt>
                    <dd className="tabular-nums font-semibold text-[#24352B]">
                      {total === 0 ? 'Free' : `₹${total.toLocaleString('en-IN')}`}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-t border-[#E0E2D6] pt-3">
                    <dt className="font-bold text-[#244C3B]">Demo total</dt>
                    <dd className="tabular-nums font-heading text-lg font-extrabold text-[#244C3B]">
                      {total === 0 ? 'Free' : `₹${total.toLocaleString('en-IN')}`}
                    </dd>
                  </div>
                </dl>
                {availableLines.length > 0 ? (
                  <Link
                    href="/checkout?source=cart"
                    className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#17645F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#124F4B]"
                  >
                    Proceed to Demo Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <p className="mt-5 rounded-lg bg-[#F3EEE8] px-3 py-2.5 text-xs text-[#657367]">
                    No available items to check out.
                  </p>
                )}
                <div className="mt-3 flex items-center justify-between gap-2">
                  <Link
                    href="/marketplace"
                    className="inline-block px-1 py-2 text-xs font-semibold text-[#17645F] hover:underline"
                  >
                    Continue shopping
                  </Link>
                  <button
                    onClick={() => {
                      clearCart();
                      toast.success('Cart cleared.');
                    }}
                    className="px-1 py-2 text-xs font-semibold text-[#657367] hover:text-[#B43C22]"
                  >
                    Clear cart
                  </button>
                </div>
                <Link
                  href="/account/downloads"
                  className="mt-2 flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#E0E2D6] px-3 py-2 text-xs font-semibold text-[#244C3B] hover:bg-[#E8F0E6]"
                >
                  <Library className="h-3.5 w-3.5" />
                  Buyer Library
                </Link>
              </div>
            </aside>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
