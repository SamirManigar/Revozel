'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Shield,
  LayoutDashboard,
  Users,
  Package,
  ShoppingBag,
  Wallet,
  Flag,
  Settings,
  ArrowLeft,
} from 'lucide-react';
import { RevozelLogo } from '@/components/brand/RevozelLogo';
import { cn } from '@/lib/utils';

const ADMIN_NAV = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users & Creators', icon: Users },
  { href: '/admin/products', label: 'Moderation', icon: Package },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/admin/payouts', label: 'Payouts', icon: Wallet },
  { href: '/admin/reports', label: 'Reports', icon: Flag },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-screen bg-[#F7F8F5] text-[#24352B]">
      <aside className="hidden w-64 shrink-0 border-r border-[#E0E2D6] bg-[#244C3B] text-[#F3EEE8] lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-[#A5C3AA]/20 px-5">
          <RevozelLogo variant="dark" size="sm" />
          <span className="rounded bg-[#B43C22] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
            Admin
          </span>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {ADMIN_NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                pathname === href
                  ? 'bg-[#17645F] text-white'
                  : 'text-[#E5E8CE]/80 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-[#A5C3AA]/20 p-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-semibold text-[#A5C3AA] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Revozel
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-14 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#E0E2D6] bg-[#FFFEFA] px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#244C3B]">
            <Shield className="h-4 w-4 shrink-0 text-[#B43C22]" />
            <span>
              Admin Console{' '}
              <span className="hidden font-normal text-[#657367] sm:inline">
                (Protected by RBAC &amp; Supabase RLS in production)
              </span>
            </span>
          </div>
          <Link href="/dashboard" className="inline-block px-1 py-2 text-xs font-semibold text-[#17645F] hover:underline">
            Seller Dashboard
          </Link>
        </header>
        {/* Mobile / tablet admin navigation (sidebar is desktop-only) */}
        <nav
          aria-label="Admin navigation"
          className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-[#E0E2D6] bg-[#FFFEFA] px-4 py-2.5 lg:hidden"
        >
          {ADMIN_NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={cn(
                'flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[13px] font-medium transition-colors',
                pathname === href
                  ? 'bg-[#244C3B] font-semibold text-[#F3EEE8]'
                  : 'border border-[#E0E2D6] text-[#24352B] active:bg-[#F3EEE8]'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          ))}
          <Link
            href="/"
            className="flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E0E2D6] px-3 text-[13px] font-medium text-[#24352B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Revozel
          </Link>
        </nav>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}
