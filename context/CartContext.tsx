'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { RevozelProduct } from '@/types/revozel';

/**
 * Revozel cart.
 *
 * Decision (Phase A): multi-item cart wired to the single shared catalogue.
 * The cart stores only a product reference plus the buyer's delivery choice
 * (Self-install vs Assisted setup). Prices are always resolved live from
 * RevozelStoreContext at render/checkout time, never stored in the cart, so
 * a seller price edit can never leave a stale total behind. Digital goods
 * are single-quantity, so there is no quantity field. Persistence is local
 * demo storage, matching the rest of the sandbox catalogue.
 */
export type CartOfferType = 'self_install' | 'assisted_install';

export interface CartItem {
  productId: string;
  slug: string;
  offerType: CartOfferType;
  addedAt: string;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  isHydrated: boolean;
  isInCart: (productId: string) => boolean;
  getCartItem: (productId: string) => CartItem | undefined;
  /** Returns 'added' for a new item, 'updated' when only the offer changed. */
  addItem: (product: Pick<RevozelProduct, 'id' | 'slug'>, offerType: CartOfferType) => 'added' | 'updated';
  setOfferType: (productId: string, offerType: CartOfferType) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'revozel_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.productId === 'string' &&
    typeof item.slug === 'string' &&
    (item.offerType === 'self_install' || item.offerType === 'assisted_install')
  );
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // De-duplicate by product, keeping the most recent entry.
          const byProduct = new Map<string, CartItem>();
          parsed.filter(isCartItem).forEach((item) => byProduct.set(item.productId, item));
          setItems(Array.from(byProduct.values()));
        }
      }
    } catch {
      // Fall back to an empty cart.
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors in demo storage.
    }
  }, [items, isHydrated]);

  const getCartItem = useCallback(
    (productId: string) => items.find((item) => item.productId === productId),
    [items]
  );

  const isInCart = useCallback((productId: string) => Boolean(getCartItem(productId)), [getCartItem]);

  const addItem = useCallback(
    (product: Pick<RevozelProduct, 'id' | 'slug'>, offerType: CartOfferType) => {
      let result: 'added' | 'updated' = 'added';
      setItems((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          result = 'updated';
          return prev.map((item) =>
            item.productId === product.id ? { ...item, slug: product.slug, offerType } : item
          );
        }
        return [
          ...prev,
          { productId: product.id, slug: product.slug, offerType, addedAt: new Date().toISOString() },
        ];
      });
      return result;
    },
    []
  );

  const setOfferType = useCallback((productId: string, offerType: CartOfferType) => {
    setItems((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, offerType } : item))
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: items.length,
      isHydrated,
      isInCart,
      getCartItem,
      addItem,
      setOfferType,
      removeItem,
      clearCart,
    }),
    [items, isHydrated, isInCart, getCartItem, addItem, setOfferType, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}

/** Live price for a cart line, resolved from the shared catalogue record. */
export function cartLinePrice(product: RevozelProduct, offerType: CartOfferType): number {
  if (
    offerType === 'assisted_install' &&
    product.systemSpecs?.assistedInstallAvailable &&
    product.systemSpecs.assistedInstallPrice
  ) {
    return product.price + product.systemSpecs.assistedInstallPrice;
  }
  return product.price;
}
