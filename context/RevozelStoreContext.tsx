'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import {
  RevozelCreator,
  RevozelProduct,
  ProductVisibility,
  DemoOrderRecord,
} from '@/types/revozel';
import { SEED_CREATORS, SEED_PRODUCTS } from '@/data/catalog';

const STORAGE_KEY_PRODUCTS = 'revozel_catalog_products_v1';
const STORAGE_KEY_CREATORS = 'revozel_catalog_creators_v1';
const STORAGE_KEY_ORDERS = 'revozel_demo_orders_v1';

// Seed media fixes applied to previously persisted demo catalogues so
// returning browsers do not keep stale/broken seed images forever.
const SEED_IMAGE_FIXES: Record<string, string> = {
  'photo-1611162617474-5b21e879e113': 'photo-1485846234645-a62644f84728',
};
function applySeedImageFixes<T>(value: T): T {
  const json = JSON.stringify(value);
  let fixed = json;
  for (const [from, to] of Object.entries(SEED_IMAGE_FIXES)) {
    fixed = fixed.split(from).join(to);
  }
  return fixed === json ? value : (JSON.parse(fixed) as T);
}

interface RevozelStoreContextValue {
  products: RevozelProduct[];
  creators: RevozelCreator[];
  demoOrders: DemoOrderRecord[];
  isHydrated: boolean;

  // Queries (shared single-source-of-truth)
  getPublicProducts: () => RevozelProduct[];
  getCreatorByHandle: (handle: string) => RevozelCreator | undefined;
  getProductsByCreator: (handle: string, includeUnlisted?: boolean) => RevozelProduct[];
  getProductBySlug: (slug: string) => RevozelProduct | undefined;
  getProductById: (id: string) => RevozelProduct | undefined;

  // Product Mutations (Seller Dashboard)
  createProduct: (product: Omit<RevozelProduct, 'id' | 'createdAt' | 'updatedAt'>) => RevozelProduct;
  updateProduct: (id: string, patch: Partial<RevozelProduct>) => void;
  deleteProduct: (id: string) => void;
  setProductVisibility: (id: string, visibility: ProductVisibility) => void;

  // Storefront Mutations (Store Editor)
  updateCreatorStore: (handle: string, patch: Partial<RevozelCreator>) => void;

  // Demo Order Mutations (Checkout — explicitly test/demo mode only)
  recordDemoOrder: (order: Omit<DemoOrderRecord, 'id' | 'createdAt' | 'mode'>) => DemoOrderRecord;
  resetDemoData: () => void;
}

const RevozelStoreContext = createContext<RevozelStoreContextValue | null>(null);

export function RevozelStoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<RevozelProduct[]>(SEED_PRODUCTS);
  const [creators, setCreators] = useState<RevozelCreator[]>(SEED_CREATORS);
  const [demoOrders, setDemoOrders] = useState<DemoOrderRecord[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate persisted browser demo state once mounted
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem(STORAGE_KEY_PRODUCTS);
      if (savedProducts) {
        const parsed = JSON.parse(savedProducts);
        if (Array.isArray(parsed) && parsed.length > 0) setProducts(applySeedImageFixes(parsed));
      }
      const savedCreators = localStorage.getItem(STORAGE_KEY_CREATORS);
      if (savedCreators) {
        const parsed = JSON.parse(savedCreators);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Demo seed creators were previously persisted as "verified";
          // they are fictional, so never show a verification badge for them.
          const seedHandles = new Set(SEED_CREATORS.map((c) => c.handle));
          setCreators(
            applySeedImageFixes(parsed).map((c: RevozelCreator) =>
              seedHandles.has(c.handle) ? { ...c, isVerified: false } : c
            )
          );
        }
      }
      const savedOrders = localStorage.getItem(STORAGE_KEY_ORDERS);
      if (savedOrders) {
        const parsed = JSON.parse(savedOrders);
        if (Array.isArray(parsed)) setDemoOrders(parsed);
      }
    } catch {
      // Fallback to seed data silently
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist changes back to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    } catch {
      // Ignore quota errors
    }
  }, [products, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_CREATORS, JSON.stringify(creators));
    } catch {
      // Ignore quota errors
    }
  }, [creators, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(demoOrders));
    } catch {
      // Ignore quota errors
    }
  }, [demoOrders, isHydrated]);

  const getPublicProducts = useCallback(
    () => products.filter((p) => p.visibility === 'published_listed'),
    [products]
  );

  const getCreatorByHandle = useCallback(
    (handle: string) => creators.find((c) => c.handle === handle),
    [creators]
  );

  const getProductsByCreator = useCallback(
    (handle: string, includeUnlisted = false) =>
      products.filter(
        (p) =>
          p.creatorHandle === handle &&
          (includeUnlisted
            ? p.visibility !== 'draft'
            : p.visibility === 'published_listed')
      ),
    [products]
  );

  const getProductBySlug = useCallback(
    (slug: string) => products.find((p) => p.slug === slug),
    [products]
  );

  const getProductById = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products]
  );

  const createProduct = useCallback(
    (input: Omit<RevozelProduct, 'id' | 'createdAt' | 'updatedAt'>): RevozelProduct => {
      const now = new Date().toISOString().split('T')[0];
      const newProduct: RevozelProduct = {
        ...input,
        id: `prod-${Date.now()}`,
        createdAt: now,
        updatedAt: now,
      };
      setProducts((prev) => [newProduct, ...prev]);
      return newProduct;
    },
    []
  );

  const updateProduct = useCallback((id: string, patch: Partial<RevozelProduct>) => {
    const now = new Date().toISOString().split('T')[0];
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: now } : p))
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const setProductVisibility = useCallback((id: string, visibility: ProductVisibility) => {
    const now = new Date().toISOString().split('T')[0];
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, visibility, updatedAt: now } : p))
    );
  }, []);

  const updateCreatorStore = useCallback(
    (handle: string, patch: Partial<RevozelCreator>) => {
      setCreators((prev) =>
        prev.map((c) => (c.handle === handle ? { ...c, ...patch } : c))
      );
    },
    []
  );

  const recordDemoOrder = useCallback(
    (order: Omit<DemoOrderRecord, 'id' | 'createdAt' | 'mode'>): DemoOrderRecord => {
      const record: DemoOrderRecord = {
        ...order,
        id: `RZ-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString(),
        mode: 'demo_test',
      };
      setDemoOrders((prev) => [record, ...prev]);
      return record;
    },
    []
  );

  const resetDemoData = useCallback(() => {
    setProducts(SEED_PRODUCTS);
    setCreators(SEED_CREATORS);
    setDemoOrders([]);
    try {
      localStorage.removeItem(STORAGE_KEY_PRODUCTS);
      localStorage.removeItem(STORAGE_KEY_CREATORS);
      localStorage.removeItem(STORAGE_KEY_ORDERS);
    } catch {
      // Ignore
    }
  }, []);

  const value = useMemo(
    () => ({
      products,
      creators,
      demoOrders,
      isHydrated,
      getPublicProducts,
      getCreatorByHandle,
      getProductsByCreator,
      getProductBySlug,
      getProductById,
      createProduct,
      updateProduct,
      deleteProduct,
      setProductVisibility,
      updateCreatorStore,
      recordDemoOrder,
      resetDemoData,
    }),
    [
      products,
      creators,
      demoOrders,
      isHydrated,
      getPublicProducts,
      getCreatorByHandle,
      getProductsByCreator,
      getProductBySlug,
      getProductById,
      createProduct,
      updateProduct,
      deleteProduct,
      setProductVisibility,
      updateCreatorStore,
      recordDemoOrder,
      resetDemoData,
    ]
  );

  return (
    <RevozelStoreContext.Provider value={value}>
      {children}
    </RevozelStoreContext.Provider>
  );
}

export function useRevozelStore() {
  const ctx = useContext(RevozelStoreContext);
  if (!ctx) {
    throw new Error('useRevozelStore must be used inside RevozelStoreProvider');
  }
  return ctx;
}
