# Revozel Deployment & Production Architecture

## 1. Local Verification

```bash
npm install
cp .env.example .env.local
npm run lint
npm run build
npm run start
```

## 2. Database & Security (Supabase)

1. Create a Supabase project (PostgreSQL + Auth + Storage).
2. Run migrations in order — `0001_revozel_schema.sql`, then
   `0002_phase_b_auth_subscriptions.sql` — via SQL Editor or Supabase CLI
   (`supabase db push`). 0002 adds profiles/roles, Paddle customer +
   subscription tables, webhook event log, entitlement view, RLS.
3. Supabase Auth → URL configuration: Site URL
   `https://revozel.vercel.app`; redirect URLs
   `https://revozel.vercel.app/auth/callback` and
   `http://localhost:3000/auth/callback`.
4. Create a **private** Storage bucket named `revozel-private-assets`.
5. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` and hosting environment variables.
6. Never expose `SUPABASE_SERVICE_ROLE_KEY` or raw bucket keys to browser code.
7. Grant admin after first sign-up:
   `update public.profiles set role='admin' where email='you@example.com';`

## 3. Authentication

- Phase B (branch `feat/phase-b-supabase-paddle`): Supabase SSR auth
  (`@supabase/ssr`) with email/password sign-up/sign-in/sign-out,
  `/auth/callback`, password reset, middleware session refresh, and
  server-verified role checks (`profiles.role`) for `/admin`.
- When Supabase env is **not** configured, the app stays in honest demo mode:
  NextAuth demo accounts (`demo@revozel.com`, `buyer@revozel.com`,
  `admin@revozel.com` / password `password`), demo catalogue, no real
  identities and no subscription entitlements. Configuring Supabase env
  switches login/register/header/dashboard to real accounts and protects
  `/dashboard`, `/account`, `/admin`.

## 4. Payments & Marketplace Settlements

- Paddle Sandbox catalog exists (Creator Pro ₹999/mo, Studio ₹2,499/mo INR)
  and checkout/webhook/entitlement code is implemented on the Phase B branch,
  failing closed without credentials; see [`docs/PADDLE.md`](PADDLE.md) for
  IDs, architecture, and the ordered owner activation checklist (Supabase →
  env → deploy → webhook destination → simulator tests incl. UPI AutoPay).
- Paddle covers Revozel's own subscription plans only; it does not split
  marketplace sales or pay out creators. Marketplace checkout remains honest
  test/demo mode with no real financial charges.
- Evaluate marketplace split-settlement eligibility based on your registered legal entity (e.g., Razorpay Route, Cashfree Easy Split, or Stripe Connect).
- Always:
  - Create orders server-side from database pricing (never trust client prices).
  - Verify payment signatures on the server.
  - Process webhooks idempotently using `payments.webhook_event_id` unique constraint.
  - Grant `product_entitlements` only after confirmed payment status.
  - Issue short-lived signed download URLs only after verifying entitlements server-side.

## 5. Optional AI Features (Gemini API)

- Keep `GEMINI_API_KEY` server-side only (never `NEXT_PUBLIC_`).
- The marketplace and storefronts operate fully without an API key.
- Wire optional listing description generation, tagging, and intelligent discovery via server Route Handlers.

## 6. Hosting (Vercel)

- Connect the Vercel plugin in Antigravity before claiming or triggering deployments.
- Recommended settings:
  - Framework Preset: Next.js
  - Build Command: `npm run build`
  - Environment Variables: copy keys from `.env.example`
- Optional Cloudflare layer: DNS, WAF rules, and asset caching in front of your custom domain only if needed.
