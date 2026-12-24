import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import React, { JSX } from "react";
import { generateGSTMetadata } from "@/lib/metadata";

export const metadata = generateGSTMetadata();

const EFFECTIVE_DATE = "19 November 2025";

export default function GstTaxesPage(): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <section
      aria-labelledby="gst-heading"
      className="bg-[#F7F8F5] text-[#24352B] py-10 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-10">
          <h1
            id="gst-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#244C3B]"
          >
            GST &amp; Taxes — How Revozel Handles It Today
          </h1>
          <p className="mt-3 text-sm text-[#657367]">
            Effective date:{" "}
            <time dateTime="2025-11-19">{EFFECTIVE_DATE}</time>
          </p>
        </header>
            <p className="mb-6 rounded-xl border border-[#CDD5C9] bg-[#F3EEE8] px-4 py-3 text-xs leading-relaxed text-[#24352B]">
              Draft policy for the Revozel demo build. Confirm the operating entity, tax registration, and contact details with qualified advisors before public launch.
            </p>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-12">
          {/* Main Content */}
          <main className="min-w-0">
            <article
              className="prose-sm md:prose-lg prose-slate max-w-none bg-[#FFFEFA] p-5 sm:p-8 md:p-12 
                         rounded-2xl shadow-sm border border-[#E0E2D6]
                         prose-a:text-[#17645F] hover:prose-a:underline prose-h3:mt-8"
            >
              <p>
                This page explains, in simple terms, how GST and taxes are
                handled on <strong>Revozel</strong> right now and what creators
                should keep in mind when selling digital products through the
                platform.
              </p>

              <h3 id="status">1. Current GST Status of Revozel</h3>
              <p>
                Revozel is currently <strong>not registered under GST</strong>.
                That means:
              </p>
              <ul>
                <li>Revozel does not charge GST on platform fees.</li>
                <li>Revozel does not collect GST or GST TCS from buyers.</li>
                <li>
                  Revozel does not file GST returns or GSTR-8 as an e-commerce
                  operator at this time.
                </li>
              </ul>
              <p>
                This may change in the future if the business scale or
                regulation requires GST registration. If that happens, we will
                update this page and notify users.
              </p>

              <h3 id="creators">2. GST &amp; Tax Considerations for Creators</h3>
              <p>
                As a creator selling on Revozel, <strong>you</strong> are
                responsible for understanding and complying with your own tax
                obligations. In particular:
              </p>
              <ul>
                <li>
                  You should determine whether your turnover or business type
                  requires GST registration under current Indian law.
                </li>
                <li>
                  If you are GST-registered, you are responsible for issuing
                  GST-compliant invoices to your customers and reporting sales
                  in your returns.
                </li>
                <li>
                  Your income from Revozel may be taxable under the Income Tax
                  Act; you should keep proper records and consult a CA where
                  needed.
                </li>
              </ul>
              <p>
                Revozel does <strong>not</strong> provide individual tax advice
                or file returns on your behalf.
              </p>

              <h3 id="buyers">3. Buyer Pricing &amp; Taxes</h3>
              <p>
                When a buyer purchases a digital product on Revozel today:
              </p>
              <ul>
                <li>
                  The price shown is the amount charged to the buyer by the
                  creator via Revozel.
                </li>
                <li>
                  Revozel does not add GST on top of this price in its own name.
                </li>
                <li>
                  If a GST-registered creator includes GST in their pricing,
                  that is between the creator and the buyer and should be
                  handled directly by the creator in their records.
                </li>
              </ul>

              <h3 id="future">4. If Revozel Registers Under GST in the Future</h3>
              <p>
                If and when Revozel becomes GST-registered or qualifies as an
                e-commerce operator for GST purposes:
              </p>
              <ul>
                <li>
                  Platform fees may become subject to GST, and tax invoices for
                  those fees may be issued.
                </li>
                <li>
                  Additional compliance (such as TCS under GST) may be
                  implemented if legally required.
                </li>
                <li>
                  Creators may receive additional tax reports or summaries from
                  Revozel to help with reconciliation.
                </li>
              </ul>
              <p>
                Any such change will be communicated clearly before it goes
                live.
              </p>

              <h3 id="records">5. Basic Record-Keeping for Creators</h3>
              <p>
                Regardless of GST registration status, creators should maintain
                simple, clean records, such as:
              </p>
              <ul>
                <li>Copies of orders and payout reports from Revozel.</li>
                <li>
                  Bank statements showing payouts received from Revozel or its
                  payment partners.
                </li>
                <li>
                  Any invoices or receipts you issue directly to customers.
                </li>
              </ul>
              <p>
                These records will help with income tax filing and future GST
                compliance if you cross thresholds later.
              </p>

              <h3 id="disclaimer">6. Disclaimer</h3>
              <p>
                This page is for general understanding only and does not
                constitute legal or tax advice. Tax rules change and their
                application depends on your specific situation. Always consult a
                qualified chartered accountant or tax professional before
                relying on this information for compliance decisions.
              </p>

              <footer className="mt-6 text-sm text-[#657367]">
                <p>
                  Last updated:{" "}
                  <time dateTime="2025-11-19">{EFFECTIVE_DATE}</time>.
                </p>
              </footer>
            </article>
          </main>

          {/* Desktop TOC (hidden on mobile) */}
          <aside className="hidden lg:block sticky top-20 self-start">
            <nav
              aria-label="Quick links"
              className="bg-[#FFFEFA] border border-[#E0E2D6] rounded-xl p-4 shadow-sm"
            >
              <p className="text-xs font-semibold text-gray-500 mb-3">
                On this page
              </p>
              <ul className="space-y-2 text-sm">
                <li>
                  <a className="hover:text-[#17645F]" href="#status">
                    1. Current GST status
                  </a>
                </li>
                <li>
                  <a className="hover:text-[#17645F]" href="#creators">
                    2. For creators
                  </a>
                </li>
                <li>
                  <a className="hover:text-[#17645F]" href="#buyers">
                    3. For buyers
                  </a>
                </li>
                <li>
                  <a className="hover:text-[#17645F]" href="#future">
                    4. Future changes
                  </a>
                </li>
                <li>
                  <a className="hover:text-[#17645F]" href="#records">
                    5. Record-keeping
                  </a>
                </li>
                <li>
                  <a className="hover:text-[#17645F]" href="#disclaimer">
                    6. Disclaimer
                  </a>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      </div>
    </section>
      <SiteFooter />
    </div>
  );
}
