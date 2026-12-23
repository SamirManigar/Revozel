import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/components/auth/AuthProvider';
import QueryProvider from '@/components/queryProvider/QueryProvider';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from '@/context/CartContext';
import { RevozelStoreProvider } from '@/context/RevozelStoreContext';
import { MobileTabBar } from '@/components/layout/MobileTabBar';

const inter = localFont({
  src: [
    { path: './fonts/inter-v20-latin-300.woff2', weight: '300', style: 'normal' },
    { path: './fonts/inter-v20-latin-regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/inter-v20-latin-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/inter-v20-latin-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/inter-v20-latin-700.woff2', weight: '700', style: 'normal' },
    { path: './fonts/inter-v20-latin-800.woff2', weight: '800', style: 'normal' },
    { path: './fonts/inter-v20-latin-900.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Revozel — Create. Showcase. Sell. Discover.',
    template: '%s | Revozel',
  },
  description:
    'A global platform where independent creators, developers, and digital entrepreneurs launch storefronts, sell digital products, distribute developer tools, publish courses, and discover business systems.',
  keywords: [
    'creator storefront platform',
    'digital product marketplace',
    'creator operating systems',
    'YouTube production OS',
    'AI automation workflows',
    'developer tools marketplace',
    'agency client management OS',
    'Revozel',
  ],
  authors: [{ name: 'Revozel' }],
  creator: 'Revozel',
  publisher: 'Revozel',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Revozel',
    title: 'Revozel — Create. Showcase. Sell. Discover.',
    description:
      'Discover powerful digital products, creator resources, developer tools, and business systems built by independent makers.',
    images: [{ url: '/brand/logo.svg', width: 1200, height: 630, alt: 'Revozel' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Revozel — Create. Showcase. Sell. Discover.',
    description: 'Creator storefronts and curated digital business systems marketplace.',
    creator: '@revozel',
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: '/brand/favicon.svg',
    shortcut: '/brand/favicon.svg',
    apple: '/brand/favicon.svg',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F8F5' },
    { media: '(prefers-color-scheme: dark)', color: '#244C3B' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="font-sans antialiased bg-[#F7F8F5] text-[#24352B] selection:bg-[#A5C3AA]/50 selection:text-[#24352B]">
        <QueryProvider>
          <AuthProvider>
            <RevozelStoreProvider>
              <CartProvider>
                {children}
                <MobileTabBar />
              </CartProvider>
            </RevozelStoreProvider>
          </AuthProvider>
        </QueryProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3200,
            style: {
              background: '#244C3B',
              color: '#F3EEE8',
              border: '1px solid #17645F',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#A5C3AA', secondary: '#244C3B' },
            },
            error: {
              iconTheme: { primary: '#FF6845', secondary: '#FFFEFA' },
            },
          }}
        />
      </body>
    </html>
  );
}
