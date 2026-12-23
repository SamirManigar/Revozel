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
2. Run `supabase/migrations/0001_revozel_schema.sql` using the SQL Editor or Supabase CLI (`supabase db push`).
3. Create a **private** Storage bucket named `revozel-private-assets`.
4. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` and hosting environment variables.
5. Never expose `SUPABASE_SERVICE_ROLE_KEY` or raw bucket keys to browser code.

## 3. Authentication

- Currently `lib/auth.ts` uses NextAuth CredentialsProvider with demo accounts (`demo@revozel.com`, `buyer@revozel.com`, `admin@revozel.com` / password `password`).
- For production, migrate authentication to Supabase Auth (email/password + OAuth) and enforce server-side session checks on `/dashboard`, `/account`, and `/admin` routes plus API route handlers.

## 4. Payments & Marketplace Settlements

- Checkout currently runs in **honest test/demo mode** with no real financial charges.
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
