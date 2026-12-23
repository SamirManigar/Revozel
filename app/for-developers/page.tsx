import Link from 'next/link';
import { ArrowRight, Code2, Cpu, Terminal } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { generateBaseMetadata } from '@/lib/metadata';

export const metadata = generateBaseMetadata({
  title: 'For Developers',
  description: 'Distribute SaaS starter kits, MCP servers, AI agent workflows, scripts, and boilerplates on Revozel.',
  path: '/for-developers',
});

export default function ForDevelopersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-[#E0E2D6] bg-[#F3EEE8] py-16">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">For Developers &amp; AI Builders</p>
            <h1 className="mt-2 font-heading text-4xl font-extrabold tracking-tight text-[#244C3B] sm:text-5xl">
              Ship boilerplates, MCP servers &amp; AI workflows with clarity
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#657367]">
              Document runtime requirements, dependencies, licences, version changelogs, and
              token cost estimates right on every product page.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/marketplace/developer-tools" className="inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#124F4B]">
                Browse Developer Tools <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/marketplace/ai-automation" className="rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] px-6 py-3 text-sm font-semibold text-[#244C3B] hover:bg-[#E8F0E6]">
                AI &amp; Automation
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: Code2, title: 'Starter Kits & Boilerplates', desc: 'Next.js, Supabase, React, Python, and multi-tenant SaaS templates with clean licence terms.' },
            { icon: Cpu, title: 'MCP Servers & Agents', desc: 'Typed Model Context Protocol servers, coding-agent skills, and reliable JSON workflow blueprints.' },
            { icon: Terminal, title: 'Scripts & Extensions', desc: 'CLI utilities, API wrappers, and browser extensions packaged with reproducible setup guides.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-6">
              <Icon className="h-6 w-6 text-[#17645F]" />
              <h2 className="mt-4 font-heading text-lg font-bold text-[#244C3B]">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#657367]">{desc}</p>
            </div>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
