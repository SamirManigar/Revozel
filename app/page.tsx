import { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { RevozelHomeClient } from '@/components/home/RevozelHomeClient';
import { generateHomeMetadata } from '@/lib/metadata';
import { generateOrganizationSchema, generateJsonLd } from '@/lib/seo';

export const metadata: Metadata = generateHomeMetadata();

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJsonLd(generateOrganizationSchema())}
      />
      <SiteHeader />
      <main className="flex-1">
        <RevozelHomeClient />
      </main>
      <SiteFooter />
    </div>
  );
}
