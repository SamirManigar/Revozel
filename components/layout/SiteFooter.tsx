import Link from 'next/link';
import { RevozelLogo } from '@/components/brand/RevozelLogo';

const footerGroups = [
  {
    title: 'Marketplace',
    links: [
      { label: 'All Products', href: '/marketplace' },
      { label: 'Creator Systems', href: '/marketplace/creator-systems' },
      { label: 'AI & Automation', href: '/marketplace/ai-automation' },
      { label: 'Developer Tools', href: '/marketplace/developer-tools' },
      { label: 'Courses', href: '/marketplace/courses-learning' },
    ],
  },
  {
    title: 'Creators',
    links: [
      { label: 'Featured Creators', href: '/creators' },
      { label: 'For Sellers', href: '/for-sellers' },
      { label: 'For Developers', href: '/for-developers' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Seller Studio', href: '/dashboard' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Guides & Playbooks', href: '/resources' },
      { label: 'Blog', href: '/blog' },
      { label: 'About', href: '/about' },
      { label: 'Help Center', href: '/help' },
      { label: 'Demo Storefront', href: '/store/revozel-demo' },
      { label: 'Admin Console', href: '/admin' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-of-service' },
      { label: 'GST & Taxes', href: '/gst-taxes' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#1F3F31] bg-[#244C3B] text-[#F3EEE8] pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-3.5">
            <Link href="/" className="inline-block">
              <RevozelLogo variant="dark" size="lg" />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A5C3AA]">
              Create. Showcase. Sell. Discover.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#E5E8CE]/80">
              Personal creator storefronts paired with a curated marketplace for digital
              products, operating systems, developer tools, and implementation services.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-8">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A5C3AA]">
                  {group.title}
                </h3>
                <ul className="mt-2 space-y-0.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-1.5 text-sm text-[#F3EEE8]/85 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#A5C3AA]/20 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#E5E8CE]/70">
            &copy; {new Date().getFullYear()} Revozel. MIT-licensed foundation.
          </p>
          <p className="text-xs text-[#E5E8CE]/65">
            Sandbox demo mode · Local catalogue persistence active.
          </p>
        </div>
      </div>
    </footer>
  );
}
