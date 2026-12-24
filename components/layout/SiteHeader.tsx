'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  ChevronDown,
  LayoutDashboard,
  Store,
  User,
  Shield,
  LogOut,
  Package,
  ArrowRight,
} from 'lucide-react';
import { RevozelLogo } from '@/components/brand/RevozelLogo';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';
import { useSupabaseUser, supabaseSignOut } from '@/components/auth/useSupabaseUser';
import { isSupabaseConfigured } from '@/lib/supabase/config';

const navLinks = [
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/creators', label: 'Creators' },
  { href: '/for-sellers', label: 'For Sellers' },
  { href: '/for-developers', label: 'Developers' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/resources', label: 'Resources' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();
  const supabaseUser = useSupabaseUser();
  const supabaseConfigured = isSupabaseConfigured();
  const displayUser = supabaseConfigured
    ? (supabaseUser ? { name: supabaseUser.name || supabaseUser.email || 'Revozel user', email: supabaseUser.email, storeSlug: '', role: '' } : null)
    : session?.user;
  const handleSignOut = async () => {
    if (supabaseConfigured) { await supabaseSignOut(); window.location.href = '/'; }
    else signOut({ callbackUrl: '/' });
  };
  const { itemCount } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(q ? `/marketplace?q=${encodeURIComponent(q)}` : '/marketplace');
  };

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-200',
          scrolled
            ? 'border-b border-[#E0E2D6] bg-[#FFFEFA]/95 backdrop-blur-md shadow-[0_1px_2px_rgba(25,54,41,0.04)]'
            : 'border-b border-[#E0E2D6]/75 bg-[#FFFEFA]'
        )}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 md:h-16 lg:px-8">
          {/* Left: Brand */}
          <Link
            href="/"
            className="flex min-h-10 shrink-0 items-center focus-visible:rounded-md"
            aria-label="Revozel Home"
          >
            <RevozelLogo size="md" />
          </Link>

          {/* Center: Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors',
                    active
                      ? 'text-[#244C3B] bg-[#E8F0E6]/75 font-semibold'
                      : 'text-[#5B695D] hover:text-[#24352B] hover:bg-[#F3EEE8]/70'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Search Toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search marketplace"
              aria-expanded={searchOpen}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-lg border text-[#24352B] transition-colors',
                searchOpen
                  ? 'border-[#17645F] bg-[#E8F0E6] text-[#17645F]'
                  : 'border-[#E0E2D6] bg-[#FFFEFA] hover:border-[#CDD5C9] hover:bg-[#F3EEE8]'
              )}
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Cart */}
            <Link
              href="/cart"
              aria-label={itemCount > 0 ? `Shopping cart, ${itemCount} item${itemCount === 1 ? '' : 's'}` : 'Shopping cart'}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#E0E2D6] bg-[#FFFEFA] text-[#24352B] transition-colors hover:border-[#CDD5C9] hover:bg-[#F3EEE8]"
            >
              <ShoppingBag className="h-4 w-4" />
              {itemCount > 0 && (
                <span className="tabular-nums absolute -right-1.5 -top-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#B43C22] px-1 text-[10px] font-bold text-white shadow-xs">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Desktop Auth */}
            <div className="hidden md:flex items-center gap-1.5 pl-1">
              {!supabaseConfigured && status === 'loading' ? (
                <div className="h-9 w-28 animate-pulse rounded-lg bg-[#E8F0E6]" />
              ) : displayUser ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="flex h-9 items-center gap-2 rounded-lg border border-[#E0E2D6] bg-[#FFFEFA] px-2.5 text-sm font-medium text-[#24352B] transition-colors hover:border-[#CDD5C9] hover:bg-[#F3EEE8]"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#244C3B] text-[11px] font-bold text-[#F3EEE8]">
                      {(displayUser.name || 'U').charAt(0).toUpperCase()}
                    </span>
                    <span className="max-w-[110px] truncate text-[13px]">{displayUser.name}</span>
                    <ChevronDown className={cn('h-3.5 w-3.5 text-[#5B695D] transition-transform', menuOpen && 'rotate-180')} />
                  </button>

                  {menuOpen && (
                    <div className="surface-popover animate-fade-slide absolute right-0 mt-2 w-60 rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-1.5">
                      <div className="mb-1 border-b border-[#E0E2D6] px-3 py-2.5">
                        <p className="truncate text-[13px] font-semibold text-[#24352B]">{displayUser.name}</p>
                        <p className="truncate text-[11px] text-[#5B695D]">{displayUser.email}</p>
                      </div>
                      <Link
                        href="/dashboard"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#24352B] hover:bg-[#E8F0E6]"
                      >
                        <LayoutDashboard className="h-4 w-4 text-[#17645F]" />
                        Seller Dashboard
                      </Link>
                      <Link
                        href={`/store/${displayUser.storeSlug || 'revozel-demo'}`}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#24352B] hover:bg-[#E8F0E6]"
                      >
                        <Store className="h-4 w-4 text-[#17645F]" />
                        View Storefront
                      </Link>
                      <Link
                        href="/account"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#24352B] hover:bg-[#E8F0E6]"
                      >
                        <Package className="h-4 w-4 text-[#5B695D]" />
                        Buyer Library
                      </Link>
                      {displayUser.role === 'Admin' && (
                        <Link
                          href="/admin"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#24352B] hover:bg-[#E8F0E6]"
                        >
                          <Shield className="h-4 w-4 text-[#FF6845]" />
                          Admin Console
                        </Link>
                      )}
                      <div className="my-1 h-px bg-[#E0E2D6]" />
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          void handleSignOut();
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#B43C22] hover:bg-[#FF6845]/10"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-medium text-[#24352B] transition-colors hover:bg-[#F3EEE8]"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    className="whitespace-nowrap rounded-lg bg-[#17645F] px-3.5 py-2 text-[13.5px] font-semibold text-[#FFFEFA] transition-colors hover:bg-[#124F4B]"
                  >
                    Start Store
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E0E2D6] bg-[#FFFEFA] text-[#24352B] lg:hidden hover:bg-[#F3EEE8]"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Inline Expandable Search Strip */}
        {searchOpen && (
          <div className="animate-fade-slide border-t border-[#E0E2D6] bg-[#F7F8F5] px-4 py-3 sm:px-6 lg:px-8">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B695D]" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search operating systems, n8n workflows, tools, creators..."
                  className="h-10 w-full rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] pl-9 pr-3 text-sm text-[#24352B] placeholder:text-[#5F6E62] focus:border-[#17645F] focus:outline-none focus:ring-2 focus:ring-[#17645F]/20"
                />
              </div>
              <button
                type="submit"
                className="h-10 shrink-0 rounded-lg bg-[#17645F] px-4 text-sm font-semibold text-white hover:bg-[#124F4B]"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E0E2D6] bg-[#FFFEFA] text-[#5B695D] hover:text-[#24352B]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Full-Height Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex lg:hidden">
          <div
            className="flex-1 bg-[#244C3B]/35 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-drawer-in flex w-[86%] max-w-[340px] flex-col bg-[#FFFEFA] shadow-2xl">
            <div className="flex h-14 items-center justify-between border-b border-[#E0E2D6] px-4">
              <RevozelLogo size="sm" />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E0E2D6] text-[#24352B]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <form onSubmit={handleSearchSubmit} className="mb-5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B695D]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search marketplace..."
                    className="h-11 w-full rounded-xl border border-[#CDD5C9] bg-[#F7F8F5] pl-9 pr-3 text-sm text-[#24352B] placeholder:text-[#5F6E62] focus:border-[#17645F] focus:outline-none"
                  />
                </div>
              </form>

              <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#5F6E62]">
                Explore
              </p>
              <nav className="space-y-0.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex min-h-[44px] items-center justify-between rounded-xl px-3 text-[15px] font-medium transition-colors',
                      isActive(link.href)
                        ? 'bg-[#E8F0E6] text-[#244C3B] font-semibold'
                        : 'text-[#24352B] active:bg-[#F3EEE8]'
                    )}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#5F6E62]" />
                  </Link>
                ))}
              </nav>

              <div className="my-4 h-px bg-[#E0E2D6]" />

              <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#5F6E62]">
                Workspace
              </p>
              <div className="space-y-0.5">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[15px] font-medium text-[#24352B] active:bg-[#F3EEE8]"
                >
                  <LayoutDashboard className="h-4 w-4 text-[#17645F]" />
                  Seller Dashboard
                </Link>
                <Link
                  href="/store/revozel-demo"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[15px] font-medium text-[#24352B] active:bg-[#F3EEE8]"
                >
                  <Store className="h-4 w-4 text-[#17645F]" />
                  Demo Storefront
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[15px] font-medium text-[#24352B] active:bg-[#F3EEE8]"
                >
                  <User className="h-4 w-4 text-[#5B695D]" />
                  Buyer Library
                </Link>
              </div>
            </div>

            <div className="pb-safe border-t border-[#E0E2D6] bg-[#F7F8F5] px-4 pt-3">
              {displayUser ? (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    void handleSignOut();
                  }}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#FF6845]/30 bg-[#FFFEFA] text-sm font-semibold text-[#B43C22]"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center justify-center rounded-xl border border-[#CDD5C9] bg-[#FFFEFA] text-sm font-semibold text-[#24352B]"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center justify-center rounded-xl bg-[#17645F] text-sm font-semibold text-white"
                  >
                    Start Store
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
