'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import {
  LayoutDashboard,
  Package,
  Store,
  ShoppingBag,
  Users,
  Wallet,
  BarChart3,
  Settings,
  LifeBuoy,
  ExternalLink,
  Plus,
  Menu,
  X,
  LogOut,
  Shield,
} from 'lucide-react';
import { RevozelLogo } from '@/components/brand/RevozelLogo';
import { cn } from '@/lib/utils';
import { useSupabaseUser, supabaseSignOut } from '@/components/auth/useSupabaseUser';
import { isSupabaseConfigured } from '@/lib/supabase/config';

const DASHBOARD_NAV = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/products', label: 'Products', icon: Package },
  { href: '/dashboard/store', label: 'Store Editor', icon: Store },
  { href: '/dashboard/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/dashboard/customers', label: 'Customers', icon: Users },
  { href: '/dashboard/earnings', label: 'Earnings', icon: Wallet },
  { href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
  { href: '/dashboard/support', label: 'Support', icon: LifeBuoy },
];

export function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const supabaseUser = useSupabaseUser();
  const supabaseConfigured = isSupabaseConfigured();
  const displayName = supabaseConfigured ? (supabaseUser?.name || supabaseUser?.email) : session?.user?.name;
  const displayEmail = supabaseConfigured ? supabaseUser?.email : session?.user?.email;
  const signedIn = supabaseConfigured ? Boolean(supabaseUser) : Boolean(session?.user);
  const handleSignOut = async () => {
    if (supabaseConfigured) { await supabaseSignOut(); window.location.href = '/'; }
    else signOut({ callbackUrl: '/' });
  };
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const storeSlug = session?.user?.storeSlug || 'revozel-demo';

  const isActive = (href: string) =>
    href === '/dashboard'
      ? pathname === '/dashboard'
      : pathname === href || pathname.startsWith(`${href}/`);

  const NavContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-[#E0E2D6] px-5">
        <Link href="/" className="flex items-center">
          <RevozelLogo size="sm" />
        </Link>
        <button
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1 text-[#657367] lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="p-4">
        <Link
          href="/dashboard/products/new"
          onClick={() => setSidebarOpen(false)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#17645F] px-3 py-2.5 text-sm font-semibold text-[#FFFEFA] transition-colors hover:bg-[#124F4B]"
        >
          <Plus className="h-4 w-4" />
          New Listing
        </Link>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4" aria-label="Dashboard navigation">
        {DASHBOARD_NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setSidebarOpen(false)}
            className={cn(
              'flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive(href)
                ? 'bg-[#E8F0E6] text-[#244C3B] font-semibold'
                : 'text-[#657367] hover:bg-[#F3EEE8] hover:text-[#24352B]'
            )}
          >
            <Icon className={cn('h-4 w-4', isActive(href) ? 'text-[#17645F]' : 'text-[#6B7A6E]')} />
            {label}
          </Link>
        ))}

        <div className="my-3 h-px bg-[#E0E2D6]" />

        <Link
          href={`/store/${storeSlug}`}
          className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#657367] hover:bg-[#F3EEE8] hover:text-[#24352B]"
        >
          <ExternalLink className="h-4 w-4 text-[#6B7A6E]" />
          View Storefront
        </Link>
        <Link
          href="/admin"
          className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#657367] hover:bg-[#F3EEE8] hover:text-[#24352B]"
        >
          <Shield className="h-4 w-4 text-[#6B7A6E]" />
          Admin Preview
        </Link>
      </nav>

      <div className="border-t border-[#E0E2D6] p-4">
        <div className="mb-3 rounded-lg bg-[#F7F8F5] px-3 py-2">
          <p className="truncate text-xs font-semibold text-[#24352B]">
            {displayName || 'Revozel Demo Studio'}
          </p>
          <p className="truncate text-[11px] text-[#657367]">
            {displayEmail || 'Sandbox seller mode'}
          </p>
        </div>
        {signedIn ? (
          <button
            onClick={() => void handleSignOut()}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#B43C22] hover:bg-[#FF6845]/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        ) : (
          <Link
            href="/login"
            className="block rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-3 py-2 text-center text-xs font-semibold text-[#244C3B] hover:bg-[#E8F0E6]"
          >
            {supabaseConfigured ? 'Sign in' : 'Sign in (demo@revozel.com)'}
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F7F8F5] text-[#24352B]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#E0E2D6] bg-[#FFFEFA] lg:block lg:sticky lg:top-0 lg:h-screen">
        <NavContent />
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 border-r border-[#E0E2D6] bg-[#FFFEFA] shadow-xl">
            <NavContent />
          </div>
          <div
            className="flex-1 bg-[#244C3B]/35 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E0E2D6] bg-[#FFFEFA]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E0E2D6] text-[#24352B] lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
            <div className="flex items-center gap-2 text-xs font-medium text-[#657367]">
              <span className="rounded-md bg-[#E8F0E6] px-2 py-0.5 font-semibold text-[#244C3B]">
                Seller Studio
              </span>
              {!session?.user && (
                <span className="hidden rounded-md bg-[#F3EEE8] px-2 py-0.5 text-[#657367] sm:inline">
                  Demo preview mode · Local persistence active
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/marketplace"
              className="inline-flex min-h-10 items-center rounded-lg border border-[#E0E2D6] bg-[#FFFEFA] px-3 py-2 text-xs font-semibold text-[#24352B] hover:bg-[#F3EEE8]"
            >
              Marketplace
            </Link>
            <Link
              href={`/store/${storeSlug}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#244C3B] px-3 py-2 text-xs font-semibold text-[#F3EEE8] hover:bg-[#193629]"
            >
              Open Store
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}
