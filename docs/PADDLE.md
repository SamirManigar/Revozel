# Revozel × Paddle — Setup & Integration Plan

Status: **Sandbox catalog + checkout settings created under owner approval
(23 Dec 2026), verified via the read-only audit key.** Separate Revozel
Sandbox account, website `https://revozel.vercel.app/`, tax mode `location`,
balance currency USD.

Created in Sandbox:
- **Revozel Creator Pro** `pro_01maht536artfpg001dztx0vcj` — price
  `pri_01maht537p0xzap42892e4d841`, ₹999.00/month INR, `saas`, no trial
- **Revozel Studio** `pro_01maht53afppwmz51v32acpm8r` — price
  `pri_01maht53cass88vmbjkkazz3v1`, ₹2,499.00/month INR, `saas`, no trial
- **UPI enabled** (card/PayPal/Apple Pay/Bancontact also enabled)
- Default payment link: `https://revozel.vercel.app/checkout`
- Client-side token "Revozel web (sandbox)"
  `ctkn_01maht5dhgyxr2zcsnnw3a4k6r` (publishable `test_…` value goes in
  `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`, not committed)
- Notification destinations: **none yet** — create after the webhook endpoint
  is implemented/deployed so the signing secret goes straight into server env

Keys: read-only audit key preserved (`custom.paddle-sandbox-revozel`);
restricted implementation key (`custom.paddle-sandbox-revozel-write`) used for
the writes above. No checkout code wired yet, no live credentials. Sandbox
only; live needs a separate account + explicit approval. Same guardrails as the
GapTuber Paddle setup: Sandbox only, never `paddle-live`, read-only until the
owner approves an account-changing operation, secrets only in the secure vault
/ server env — never in chat, code, logs, or GitHub.

## What "connected" means today

- The 14 official Paddle agent skills are installed (`~/workspace/custom-skills/paddle-*`).
- The `paddle-sandbox` MCP connector (`custom.paddle-sandbox`) reaches
  `sandbox-mcp.paddle.com` with the Sandbox API key from the secure vault.
- Read-only onboarding audit verified 23 Dec 2026:
  - Environment: `sandbox`, account present, legal name + email set
  - Account website is `https://www.gaptuber.app/` — this is the **same
    Sandbox account as GapTuber** (see "Account sharing" below)
  - Catalog: **empty** (0 products) — GapTuber catalog creation is still
    pending owner approval, so nothing exists to conflict with yet
  - Default payment link: not set (`default_url: null`)
  - Notification destinations: none
  - Payment methods enabled: card, PayPal, Apple Pay, Bancontact.
    **UPI is available but disabled.**
  - API key permissions are read-only: `account.read`, `checkout_domain.read`,
    `checkout_settings.read`, `customer.read`, `price.read`, `product.read`,
    `subscription.read`, `subscription_history.read`, `transaction.read`
  - Can't tell (missing read permissions): client-side tokens
    (`client_token.read`), sales tax (`tax_settings.read`), balance currency
    (`balance_currency.read`)

## Critical architecture note: marketplace payouts

Paddle is a merchant of record for **your own** products. It does **not**
split a sale between Revozel and a third-party creator, and it does not pay
out creator earnings. That has two consequences:

1. **Revozel subscription plans (Creator Pro, Studio) are a clean Paddle fit.**
   Revozel is the seller; Paddle handles checkout, tax, invoicing, dunning.
2. **Marketplace listings are not a clean fit.** If a creator's product sells
   through Paddle, Revozel is the seller of record and owes the creator their
   share manually (bank transfer, tax withholding, GST paperwork, refund
   clawbacks). True split settlements still need a marketplace-eligible
   provider (Razorpay Route / Cashfree Easy Split / Stripe Connect) or a
   deliberate manual-payout operating model.

Recommended sequencing: Paddle for Revozel plans first; marketplace checkout
stays test-mode until the payout model is decided. Do not present Paddle as
solving creator payouts.

## Approved Sandbox catalog (owner approval 23 Dec 2026)

Creator Pro ₹999/month + Studio ₹2,499/month, **INR base currency, no trial,
no yearly pricing for now** (validate monthly demand first), `saas` tax
category. INR is supported for recurring payments and UPI AutoPay is available
for subscriptions; the account's USD balance currency is separate from INR
pricing currency. Safeguards agreed: preserve the read-only audit key; use a
separate restricted implementation key with only required write permissions;
enable UPI AutoPay and test Indian recurring subscriptions in Sandbox;
configure signed webhooks and test activation/cancellation/failed payments;
create only Revozel's two subscription products. Sandbox only — no live
transactions or production deployment.

Derived from `app/pricing/page.tsx`:

| Product | Price | Billing | Tax category |
| :--- | :--- | :--- | :--- |
| Revozel Creator Pro | ₹999.00 (`99900` paise) | Monthly recurring | `saas` |
| Revozel Studio / Agency | ₹2,499.00 (`249900` paise) | Monthly recurring | `saas` |

- Starter (₹0) needs no Paddle product.
- Decided: INR base, no trial, yearly later.
- Marketplace seed listings (13 published) are **not** proposed as Paddle
  products until the payout model above is decided.

## Permissions to add before implementation

In Paddle Sandbox → Settings → Authentication, create a **separate restricted
implementation key** (preserve the read-only audit key) with:

- `product.write`, `price.write` — catalog creation
- `client_token.read`, `client_token.write` — Paddle.js client-side token
- `checkout_settings.write` — default payment link, enable UPI
- `notification_setting.read`, `notification_setting.write` — webhooks
- `tax_settings.read`, `balance_currency.read` — complete the audit

## Environment variables (see `.env.example`)

```bash
PADDLE_ENV=sandbox
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=   # test_... in sandbox, safe for frontend
PADDLE_API_KEY=                    # server-only, pdl_sdbx_... in sandbox
PADDLE_WEBHOOK_SECRET=             # server-only, from notification destination
PADDLE_PRICE_CREATOR_PRO=pri_01maht537p0xzap42892e4d841
PADDLE_PRICE_STUDIO=pri_01maht53cass88vmbjkkazz3v1
```

Checkout must fail closed while any of these are missing, and the demo
test-mode checkout stays until Sandbox checkout + webhooks are verified with
the Paddle simulator.

## Account separation (decided 23 Dec 2026)

Revozel gets its **own** Paddle Sandbox account, separate from GapTuber's:
separate product catalogues, websites, checkout configurations, notifications,
test customers, API keys, and permissions, so Revozel can move to its own Live
account when ready. Paddle separates sandbox and live data, credentials,
products, and settings; website approval, display name, statement descriptor,
tax settings, and payouts are account-level, so `gaptuber.app` approval would
not cover a Revozel domain in live either.

Owner steps to create it:
1. Sign up for a Paddle Sandbox account for Revozel (separate from GapTuber).
2. In Sandbox → Settings → Authentication, create an API key. Start
   read-only; write permissions are added only when catalog creation is
   approved.
3. Enter the key through the secure vault link Muse provides (never in chat).
4. Muse then runs the read-only onboarding audit against the new account and
   confirms the website/catalog are Revozel's before anything else.

## Next steps (owner gates)

1. ✅ Done: separate Revozel Sandbox account created, key entered via secure
   vault, verified read-only (website revozel.vercel.app, catalog empty).
2. Add the permissions above to the Revozel Sandbox key when approved.
3. ✅ Catalog created in Sandbox 23 Dec 2026; UPI enabled; default payment
   link + client-side token set; IDs recorded above.
4. ✅ Code implemented on `feat/phase-b-supabase-paddle` (see below), failing
   closed until credentials exist. Next owner steps: Supabase project +
   migrations, env vars, webhook destination, simulator tests. No live
   switch without separate explicit approval.

## Implementation status (Phase B branch, 23 Dec 2026)

Implemented in code, **not yet verified against a real Supabase project or
the Paddle simulator** (no credentials in env yet):

- Supabase SSR auth (`@supabase/ssr`): browser/server/middleware/admin
  clients, session refresh, `/dashboard`+`/account`+`/admin` protection when
  configured (admin needs server-verified `profiles.role='admin'`), demo
  mode preserved when unconfigured. Email/password sign-up/sign-in/sign-out,
  `/auth/callback`, password reset.
- Migration `0002_phase_b_auth_subscriptions.sql`: `profiles`
  (buyer/seller/admin, default seller), signup trigger (+ legacy `users`
  mirror), `paddle_customers`, `subscriptions`, `paddle_events`
  (idempotency), `user_entitlements` view, RLS read-own / service-role
  writes only.
- `POST /api/paddle/checkout`: server-verified user, plan→price from env,
  server-generated `custom_data {user_id, plan}`, token/env mismatch guard,
  401 signed-out / 503 unconfigured. Pricing buttons open Paddle.js overlay;
  success shows "processing" and grants nothing locally.
- `POST /api/paddle/webhook`: raw-body HMAC verification (5-min replay
  window), insert-first idempotency on `event_id`, `occurred_at` ordering
  guard, unknown price/user recorded with no entitlement, 400 bad
  signature, 500 transient (event row cleared so Paddle retry reprocesses).
- Entitlements derived from DB rows only (`lib/billing/`): active/trialing;
  canceled honoured until period end; past_due 7-day grace. **Never
  localStorage, never checkout callback.**
- `POST /api/paddle/portal`: mints Customer Portal session with
  `PADDLE_API_KEY` for the mapped customer; 503 when unconfigured.
- Unit tests: `npm test` (signature, replay, plan mapping, entitlement,
  stale events, webhook extraction).

### Owner activation checklist (ordered)

1. Create Supabase project; run migrations `0001` then `0002`.
2. Supabase Auth → URL configuration: Site URL + redirect URLs
   `https://revozel.vercel.app/auth/callback` and
   `http://localhost:3000/auth/callback`.
3. Set env (Vercel + local): `NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server-only),
   `PADDLE_ENV=sandbox`, `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` (test_…),
   `PADDLE_API_KEY` (pdl_sdbx_…, server-only), price IDs (already in
   `.env.example`).
4. Deploy the branch (preview) so `/api/paddle/webhook` is reachable.
5. Paddle Sandbox → Events → Notifications → New destination: URL
   `https://<deployment>/api/paddle/webhook`, usage type Both (simulator +
   real sandbox events), events: `transaction.completed`,
   `transaction.payment_failed`, `subscription.created`,
   `subscription.updated`, `subscription.canceled`, `subscription.paused`,
   `subscription.resumed`, `subscription.past_due`. Copy the destination
   secret straight into `PADDLE_WEBHOOK_SECRET` env (never chat/Git).
6. Simulator + real Sandbox checkout tests: sign up → subscribe Creator Pro
   (card + UPI AutoPay test) → entitlement appears only after webhook;
   cancel (access until period end); failed payment → past_due grace;
   duplicate/stale event replay; portal link.
7. Grant admin: `update public.profiles set role='admin' where email='…';`

