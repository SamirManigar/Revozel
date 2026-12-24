'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Package, Download, BookOpen, Settings, LayoutDashboard } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { cn } from '@/lib/utils';

const ACCOUNT_NAV = [
  { href: '/account', label: 'Library Overview', icon: LayoutDashboard },
  { href: '/account/orders', label: 'Orders', icon: Package },
  { href: '/account/downloads', label: 'Downloads', icon: Download },
  { href: '/account/courses', label: 'Courses', icon: BookOpen },
  { href: '/account/settings', label: 'Settings', icon: Settings },
];

export function AccountShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-10 lg:pb-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="Account navigation" className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-2 lg:flex-col lg:overflow-visible">
              {ACCOUNT_NAV.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    pathname === href
                      ? 'bg-[#E8F0E6] text-[#244C3B] font-semibold'
                      : 'text-[#657367] hover:bg-[#F3EEE8] hover:text-[#24352B]'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </nav>
          </aside>
          <div className="lg:col-span-9">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
