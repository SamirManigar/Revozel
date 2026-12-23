# Revozel

**Create. Showcase. Sell. Discover.**

Revozel is a global creator storefront platform and digital business systems marketplace built by transforming the MIT-licensed **GetVik** Next.js frontend repository.

> **For Muse AI / Future Contributors:** This `README.md` is the authoritative handoff document explaining what has already been built, what is running in local sandbox/demo mode vs. production-ready, which legacy files still exist, and the exact roadmap for continuing development.

---

## 1. Product Identity & Positioning

- **Official Name:** Revozel
- **Tagline:** `Create. Showcase. Sell. Discover.`
- **Core Idea:** Combine personal creator websites (`/store/[handle]`) with a curated central marketplace (`/marketplace`) powered by **one shared product catalogue** (zero duplicate product records).
- **Primary Launch Niche:** Working **creator & agency operating systems** (YouTube Production OS, Video Agency Client Management OS, AI Content Automation System, Automated Lead Management System, Creator Business Growth Kit, etc.) alongside digital downloads, creative/3D assets, video editing resources, developer tools (starter kits, MCP servers, scripts), courses, and services.
- **Target Audience:** YouTube & Instagram creators, educators, indie developers, AI/automation specialists, 3D artists, designers, video editors, freelancers, and small agencies.

### Visual Brand System & Design Guardrails

Maintain a restrained, editorial SaaS aesthetic (inspired by Stripe / Linear / Gumroad clarity — **not** neon, glassmorphism everywhere, or generic purple AI gradients):

| Token | Hex | Role |
| :--- | :--- | :--- |
| Deep Teal | `#17645F` | Primary actions, active highlights, links |
| Evergreen | `#244C3B` | Headings, dark footer, primary brand anchor |
| Muted Forest Sage | `#789575` | Hover accents, subtle UI highlights |
| Soft Sage Green | `#A5C3AA` | Dark-background accents, secondary marks |
| Coral Orange | `#FF6845` | Sparingly used conversion/rating accent |
| Warm Ivory | `#F3EEE8` | Editorial hero & warm highlight bands |
| App Background | `#F7F8F5` | Primary neutral page surface |
| Card Surface | `#FFFEFA` | Crisp elevated content cards |
| Green Tint | `#E8F0E6` | Selected states, soft system sections |
| Primary Text | `#24352B` | High-contrast body copy |
| Secondary Text | `#5B695D` | Supporting labels and metadata |
| Muted Text | `#7B857B` | Tertiary metadata |
| Border / Strong | `#E0E2D6` / `#CDD5C9` | Hairline rules and card outlines |

- **Color balance:** ~75–85% neutral surfaces, ~10–15% Evergreen/Deep Teal/Sage, minimal coral accents.
- **Typography:** `Plus Jakarta Sans` (headings, via `next/font/google`) + `Inter` (local woff2 UI font, `app/fonts/`). Use `tabular-nums` for prices, ratings, and counts.
- **Logo System (SVG):** Located in `/public/brand/` (`logo.svg`, `logo-dark.svg`, `mark.svg`, `favicon.svg`), mirrored in `app/icon.svg`, and rendered via `components/brand/RevozelLogo.tsx`.
- **Mobile-first UX:** Keep headers compact (`56px` mobile / `64px` desktop), use horizontal `no-scrollbar` snap rails on small screens, maintain `>=44px` touch targets in drawers, preserve `pb-safe` iOS insets, and avoid stacking repetitive full-width boxed grids.

---

## 2. Verified Tech Stack

From `package.json`:

- **Framework:** Next.js `15.5.6` (App Router)
- **UI Library:** React `19.1.0`, TypeScript `5`
- **Styling:** Tailwind CSS `4` (`@tailwindcss/postcss`, `@tailwindcss/typography`)
- **Auth (demo layer):** `next-auth` `4.24.11` (CredentialsProvider at `app/api/auth/[...nextauth]/route.ts`)
- **Icons / UI:** `lucide-react` `0.546.0`, Radix UI (`accordion`, `dialog`, `slot`), `clsx`, `tailwind-merge`, `class-variance-authority`
- **Content:** `react-markdown` `10.1.0`, `remark-gfm`, `rehype-sanitize`, `gray-matter`, `next-mdx-remote`
- **State / Data:** React Context (`RevozelStoreContext`, `CartContext`), `@tanstack/react-query` `5.90.6`, `react-hot-toast`
- **Motion (legacy pages):** `framer-motion`, `gsap`
- **Note on Windows SWC:** On this machine `npm run build` fell back to `@next/swc-wasm-nodejs` cleanly and completed with exit code `0` (`73/73` routes). `outputFileTracingRoot: process.cwd()` is set in `next.config.ts`.

---

## 3. Repository Structure & Route Map

### Active Revozel Architecture

```text
app/
├── layout.tsx                        # Root layout: fonts, providers, Toaster, MobileTabBar
├── globals.css                       # Revozel design tokens, elevation & mobile utilities
├── page.tsx                          # Homepage (renders RevozelHomeClient)
├── marketplace/
│   ├── page.tsx                      # Central marketplace (Suspense-wrapped MarketplaceClient)
│   └── [category]/page.tsx           # Category views (/marketplace/creator-systems, etc.)
├── product/[slug]/page.tsx           # Canonical product detail page (specs, tiers, curriculum)
├── creators/
│   ├── page.tsx                      # Creator directory
│   └── [handle]/page.tsx             # Redirects to /store/[handle]
├── store/[storeSlug]/
│   ├── page.tsx                      # Personal creator storefront (3 themes + section builder)
│   └── product/[productSlug]/page.tsx # Legacy redirect -> /product/[productSlug]
├── for-sellers/page.tsx              # Seller marketing page
├── for-developers/page.tsx           # Developer & AI builder marketing page
├── resources/page.tsx                # Guides & playbooks index
├── about/page.tsx                    # About Revozel
├── pricing/page.tsx                  # Indicative pricing plans
├── help/page.tsx                     # FAQ / Help Center
├── login/page.tsx                    # Demo sign-in (with quick-fill demo account buttons)
├── register/page.tsx                 # Demo registration flow
├── forgot-password/page.tsx          # Password reset request (simulated)
├── reset-password/page.tsx           # Password reset form (simulated)
├── cart/page.tsx                     # Cart landing view
├── checkout/page.tsx                 # Honest test-mode checkout (no real charges)
├── order-complete/page.tsx           # Test-mode order confirmation
├── account/                          # Buyer library: overview, orders, downloads, courses, settings
├── dashboard/                        # Seller Studio (via app/(dashboard)/)
│   ├── page.tsx                      # Overview (honest session metrics + listings table)
│   ├── products/                     # Shared catalogue CRUD: list, /new, /[id]
│   ├── store/page.tsx                # Visual Store Editor (theme, order, visibility, SEO)
│   ├── orders/page.tsx               # Session demo orders
│   ├── customers/page.tsx            # Derived from session demo orders
│   ├── earnings/page.tsx             # Illustrative 8% fee breakdown (no real wallet/escrow)
│   ├── analytics/page.tsx            # Honest placeholder awaiting backend events
│   ├── billing/page.tsx              # Revozel Starter demo billing view
│   ├── settings/page.tsx             # Seller preferences (local)
│   └── support/page.tsx              # Support form (demo capture)
├── admin/                            # Admin preview console: overview, users, products, orders, payouts, reports, settings
├── api/auth/[...nextauth]/route.ts   # NextAuth handler
├── sitemap.ts & robots.ts            # SEO sitemap & robots config
└── (public)/discover/...             # Redirects -> /marketplace

components/
├── brand/RevozelLogo.tsx             # Reusable mark + wordmark lockup
├── layout/SiteHeader.tsx             # Scroll-aware header, expandable search, mobile drawer
├── layout/MobileTabBar.tsx           # 5-tab mobile bottom bar (auto-hidden on product/checkout/dashboard/admin/auth)
├── layout/SiteFooter.tsx             # Evergreen footer
├── home/RevozelHomeClient.tsx        # Editorial homepage + hero search + interactive system inspector
├── marketplace/
│   ├── MarketplaceClient.tsx         # Live search (?q=), chips, desktop sidebar, mobile bottom-sheet filters, grid/list toggle
│   ├── RevozelProductCard.tsx        # Grid + compact card variants
│   ├── RevozelCreatorCard.tsx        # Creator storefront preview card
│   └── ProductDetailClient.tsx       # Specs, self-install/assisted toggle, sticky mobile buy bar
├── store/CreatorStorefrontClient.tsx # Themed storefront + sticky populated-section quick-jump nav
├── creators/CreatorsDirectoryClient.tsx
└── dashboard/ProductEditorForm.tsx   # Shared create/edit product form

context/RevozelStoreContext.tsx       # Client-side single source of truth (persisted to localStorage)
data/catalog.ts                       # Seeded creators (6) & products (13 + 1 draft)
types/revozel.ts                      # Core domain types, categories, themes, helpers
supabase/migrations/0001_revozel_schema.sql  # Full PostgreSQL schema + Row Level Security policies
docs/DEPLOYMENT.md                    # Supabase, Auth, Payments, Gemini & Vercel setup guide
public/brand/                         # Vector logo SVGs
```

### Legacy GetVik Files Still Present (Untouched for Reference)

These files remain from the original MIT repository and have **not** yet been deleted or fully migrated:
- `content/blog/*.mdx` and `app/blog/...` (original GetVik blog posts & routes)
- `app/about-us/`, `app/contact/`, `app/privacy-policy/`, `app/terms-of-service/`, `app/gst-taxes/`
- `app/signin/` and `app/signup/` (already redirect to `/login` and `/register`)
- `app/onboarding/`, `app/profile/`, `app/verify-email/`, `app/payment/callback/`, `app/subscription/callback/`
- `app/(dashboard)/dashboard/subscription/` and `app/(dashboard)/dashboard/transactions/`
- `data/mock.ts`, `services/*.ts` (original mock service stubs)

---

## 4. What Is Completed vs. What Is Still Demo/Mocked

### Completed & Working Today (Frontend + Demo Persistence)
- Full Revozel brand identity, color tokens, SVG logo system, and `Plus Jakarta Sans` + `Inter` typography.
- Mobile-optimized responsive UI across homepage, marketplace, product details, creator storefronts, header, drawer, bottom tab bar, and seller studio.
- **Single-source-of-truth shared catalogue** backed by `localStorage` keys:
  - `revozel_catalog_products_v1`
  - `revozel_catalog_creators_v1`
  - `revozel_demo_orders_v1`
- Editing/creating a product in `/dashboard/products` or changing visibility (`draft` / `published_listed` / `published_unlisted`) immediately updates `/marketplace`, `/product/[slug]`, and `/store/[handle]`.
- Store Editor (`/dashboard/store`) updates theme (`editorial-ivory`, `evergreen-studio`, `sage-minimal`), bio, SEO metadata, section ordering, and section visibility live on `/store/revozel-demo`.
- Sticky mobile purchase bar on `/product/[slug]` synced with `Self-install` vs `Assisted installation`.
- Marketplace live search (`?q=`), category/type/price/creator filtering, sorting, active filter chips, mobile bottom-sheet filter drawer, and grid/compact list toggle.
- Working system specifications on listings (problem solved, expected result, supported apps, dependencies, API cost estimates, setup difficulty, last-tested date, changelog).
- Clean production build (`npm run build` passed `0` errors, `73/73` routes).
- Broken Unsplash URLs in `data/catalog.ts` (`photo-1536240478700-b869070f9279` and `photo-1574717024453-354056afc676`) replaced with working Unsplash URLs.

### Demo / Not Yet Production-Wired
- **Database & Auth:** No live Supabase project connected yet. `lib/auth.ts` uses hardcoded demo credentials; `supabase/migrations/0001_revozel_schema.sql` is ready to push.
- **Route Protection Middleware:** `/dashboard`, `/admin`, and `/account` are currently accessible in sandbox preview mode so reviewers can test all UI flows without logging in. Add real server-side RBAC enforcement before going live.
- **File Delivery:** Download buttons in `/account/downloads` show a toast explaining that signed URL generation activates once Supabase Storage (`revozel-private-assets`) is configured.
- **Payments & Payouts:** `/checkout` runs in **honest test mode** (no real card/UPI charges, no fake gateway claims). Real split settlements require onboarding a marketplace-eligible payment provider (`Razorpay Route`, `Cashfree Easy Split`, or `Stripe Connect`) with server-side signature verification and idempotent webhooks.
- **Analytics & Reviews:** No fabricated live visitor graphs. Analytics page honestly awaits event ingestion.
- **AI Features:** `GEMINI_API_KEY` is optional and not wired yet. Core platform runs without it.
- **Deployment:** Vercel plugin sign-in / deployment has not been run yet.
- **Automated Visual QA:** Build & compilation passed, and two 404 images spotted in server logs were fixed, **but** full multi-viewport browser QA (desktop/tablet/mobile screenshots, console check, form interactions across all routes) has not yet been completed.

---

## 5. Roadmap — What To Do Next (Recommended Order for Muse AI)

### Phase A: Frontend Polish & Legacy Cleanup (Immediate Priority)
1. **Run a real build + visual QA pass** across `390px` (mobile), `768px` (tablet), and `1280px+` (desktop) using Chrome DevTools / Playwright. Fix any spacing, overflow, or contrast issues.
2. **Audit remaining images** in `data/catalog.ts` and `public/` to ensure zero 404s or broken thumbnails.
3. **Consolidate & polish remaining legacy routes:**
   - Replace/rebrand GetVik references in `app/about-us/`, `app/contact/`, `app/privacy-policy/`, `app/terms-of-service/`, `app/gst-taxes/`, and `content/blog/` (or redirect legacy duplicates cleanly to `/about`, `/help`, `/resources`).
   - Polish visual styling inside `/dashboard/store` live preview, `/dashboard/products`, `/checkout`, and `/admin` for even tighter mobile UX (e.g., card views for tables on narrow phones instead of horizontal table scrolling).
4. **Upgrade cart support:** Currently `/product/[slug]` routes straight to `/checkout?product=...&offer=...` and `/cart` is a lightweight bridge page. Either wire multi-item cart checkout via `CartContext` or simplify the header bag icon into a quick Library/Checkout shortcut if single-item direct checkout is preferred.
5. **Add subtle motion & micro-interactions** (respecting `prefers-reduced-motion`) without hurting performance or looking flashy.

### Phase B: Supabase Backend & Auth
1. Connect a Supabase project and run `supabase/migrations/0001_revozel_schema.sql` (plus seed script for initial categories/creators/products).
2. Replace `next-auth` demo credentials in `lib/auth.ts` with Supabase Auth (SSR cookies + email/password + OAuth).
3. Protect `/dashboard`, `/account`, and `/admin` routes via server-side auth & role checks (`middleware.ts` + layout checks).
4. Replace `RevozelStoreContext` `localStorage` mutations with Supabase Server Actions / Route Handlers using Zod validation and strict RLS enforcement.
5. Create private bucket `revozel-private-assets` and implement `/api/downloads/[fileId]` that verifies `product_entitlements` before returning a short-lived signed URL.

### Phase C: Real Payments, Entitlements & Notifications
1. Confirm Indian marketplace entity eligibility for split settlements (Razorpay Route / Cashfree Easy Split / Stripe Connect).
2. Implement server-side order creation (always read prices from DB, never trust client totals).
3. Build signed, idempotent webhook handler writing to `payments` (`webhook_event_id` unique) and granting `product_entitlements` only on confirmed payment status.
4. Add refund, invoice, and transactional email flows.

### Phase D: Signature Features, Courses & Optional AI
1. Working Systems extras: guided installation request workflow (`ServiceRequests`), version update notifications, verified testing badges.
2. Courses & Memberships: video lesson player, student progress tracking, recurring access architecture.
3. Optional server-side Gemini API helpers (gated cleanly when `GEMINI_API_KEY` is present): listing description writer, category/tag suggestions, smart marketplace search.
4. Event analytics pipeline (page views, outbound clicks, checkout starts, conversions) feeding `/dashboard/analytics`.

### Phase E: Production Deployment & Monitoring
1. Connect Vercel, configure environment variables from `.env.example`, and verify preview & production builds.
2. Run security review (auth, RLS policies, private buckets, CSP headers in `next.config.ts`, rate limits).

---

## 6. Guardrails for Muse AI

- **Never fake real payments, balances, wallets, escrow, verification badges, or analytics.** Always clearly label demo/test-mode states.
- **Never duplicate product records** across storefront, marketplace, and product detail views — keep a single shared catalogue.
- **Never expose secrets or private storage keys to client code.** (`SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, webhook secrets are server-only.)
- **Preserve `LICENSE`** (original MIT copyright notice for GetVik).
- **Keep the UI calm, editorial, and mobile-first** using the Revozel palette above — avoid over-designed gradients, pill-spam, or heavy shadows.
- **Verify changes with `npm run build`** before committing/pushing.

---

## 7. Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

For production preview:

```bash
npm run build
npm run start
```

### Demo Accounts (on `/login`, password for all is `password`)

| Role | Email | Default Redirect |
| :--- | :--- | :--- |
| Creator / Seller | `demo@revozel.com` | `/dashboard` |
| Buyer | `buyer@revozel.com` | `/account` |
| Admin | `admin@revozel.com` | `/admin` |

### Key Docs

- Deployment & infra guide: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)
- Database schema & RLS: [`supabase/migrations/0001_revozel_schema.sql`](supabase/migrations/0001_revozel_schema.sql)
- Env template: [`.env.example`](.env.example)

## License

MIT License — original GetVik copyright notice preserved in [`LICENSE`](LICENSE).
