'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Users, Package, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';

const TABS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/marketplace', label: 'Explore', icon: Compass },
  { href: '/creators', label: 'Creators', icon: Users },
  { href: '/account', label: 'Library', icon: Package },
  { href: '/dashboard', label: 'Studio', icon: LayoutDashboard },
];

export function MobileTabBar() {
  const pathname = usePathname();

  // Hide on product pages (sticky buy bar lives there), checkout, dashboard, admin, auth
  const shouldHide =
    pathname.startsWith('/product/') ||
    pathname.startsWith('/checkout') ||
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/register');

  if (shouldHide) return null;

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E0E2D6] bg-[#FFFEFA]/96 backdrop-blur-md md:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-15">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 text-[10.5px] font-medium transition-colors',
                active ? 'text-[#17645F] font-semibold' : 'text-[#5B695D]'
              )}
            >
              <Icon
                className={cn('h-5 w-5 transition-transform', active && 'scale-105 stroke-[2.25]')}
              />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
