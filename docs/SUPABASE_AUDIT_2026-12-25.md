# Supabase activation audit — 25 Dec 2026

Project ref `gzuajxvkrmcrndmmbzxc` (region Mumbai per owner; not independently
verified — no Supabase connector is connected to the agent environment).
Auth endpoint responds (401 without apikey = project live, key required).
No SQL has been applied. This document + migration 0003 await owner approval.

Verified via Vercel connector 25 Dec 2026 (after initial report):
- Preview deployment for commit 71ddfbb: **READY**
  (dpl_7rjb2k3m9ZHCvDCduvrF3JkDxrce, branch feat/phase-b-supabase-paddle,
  target preview — production untouched).
- Preview env vars present (names/targets only, values never read):
  NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_SECRET_KEY (sensitive) — all Preview-only. No Paddle env vars
  in Preview yet, so checkout fails closed as designed.

## Critical findings in 0001/0002

1. **No explicit GRANTs anywhere.** Since 30 Oct 2026 Supabase does not
   auto-expose new `public` tables to the Data API. Without grants,
   `anon`/`authenticated` get 42501 through supabase-js regardless of RLS.
   The app would be dead on arrival.
2. **RLS disabled on 6 tables**: `product_categories`, `product_versions`,
   `order_items`, `payments` (incl. `raw_payload`), `course_modules`,
   `course_lessons` (incl. `video_storage_key`). With legacy default grants
   these would be world-readable/writable via the publishable key.
3. **Privilege escalation**: `users` update-own policy had no WITH CHECK and
   no column restriction — any signed-in user could set `role='admin'`
   (and change email/id). Same class of bug for `creator_profiles.is_verified`.
4. **Seller self-service broken**: `creator_profiles` had RLS + zero policies,
   so owner policies on stores/products/payouts subquerying it matched no
   rows. Public storefronts also could not read creator profiles.
5. **RLS recursion**: `profiles` update policy subqueried `profiles`
   (SQLSTATE 42P17 at runtime).
6. **Signup fragility**: `handle_new_user` inserted `email=''` for
   email-less signups; unique constraint aborts the second such signup.
   `search_path=public` on a security-definer function.
7. **Missing access paths**: no admin policies; buyers could not read
   `order_items`; sellers could not read orders for their products;
   reviews/support had RLS with no policies (deny-all); storage bucket was
   only a comment, no bucket, no storage policy decision.
8. **Key-name mismatch (code)**: Vercel env uses new
   `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` / `SUPABASE_SECRET_KEY`; code read
   only legacy `..._ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY`. Fixed in code
   (new names preferred, legacy accepted).
9. Minor: no `updated_at` triggers; missing FK indexes; 0001 policies are
   not re-runnable (no DROP IF EXISTS); `product_entitlements` unique
   (user, product) blocks re-grant history after refund/repurchase;
   global product slug uniqueness; `featured_product_ids` has no FK.

## What 0003 does (additive, idempotent where practical)

- Private-schema security-definer helpers (`is_admin`, `my_creator_id`,
  `owns_product`, `has_entitlement`, ...) so policies never recurse.
- RLS enabled on **every** public table.
- `REVOKE ALL` from anon/authenticated, then least-privilege explicit
  grants; column-level grants keep `role`, `email`, `is_verified`,
  `storage_key`, `video_storage_key` out of client reach.
- Full policy set: public catalogue (published store / non-draft product /
  published creator), owner management, buyer own orders/items/downloads
  metadata, seller order visibility, entitled-only reviews, admin read,
  support own-row. `payments` + `paddle_events`: service-role only.
  Subscriptions/paddle_customers: read-own (unchanged from 0002).
- Signup trigger hardened (`search_path=''`, NULL email, conflict-safe);
  `email` columns nullable.
- Private storage bucket created, forced non-public, **no** direct
  anon/authenticated storage policies — server-signed URLs only.
- `updated_at` triggers + FK indexes.

Validated: all three migrations parse with a real PostgreSQL parser
(pglast), and runtime-verified against a disposable Postgres — see
"Disposable-DB verification" below (49/49, later extended). Still not
applied to, or tested against, the live project.

## Execution plan (after owner approval)

1. Owner confirms: Vercel Preview `71ddfbb` Ready; Preview env vars present
   (names only); Supabase project region/settings (Data API exposure off).
2. Apply 0001 → 0002 → 0003 to a disposable/branch database first; run
   RLS smoke tests as anon / buyer / seller / admin (catalogue read,
   draft hidden, role-escalation attempt fails, own-order read,
   other-user order denied, paddle_events denied).
3. Apply to project `gzuajxvkrmcrndmmbzxc` via SQL editor or `supabase db push`.
4. Auth URL config: site URL + `/auth/callback` redirects (preview + prod domain).
5. Push env-key code fix + 0003 to `feat/phase-b-supabase-paddle`;
   verify Preview signup → profile row created → billing page DB state.
6. Only then: Paddle Sandbox webhook destination + simulator tests.
   Subscriptions stay inactive until verified webhook events land.

Rollback: 0003 is additive (no data destruction). Worst case, policies/grants
can be dropped and re-applied; tables/data from 0001/0002 are untouched.

## Disposable-DB verification (25 Dec 2026, owner-approved Option 1)

Embedded throwaway Postgres with Supabase bootstrap simulated (anon /
authenticated / service_role roles, auth + storage schemas, auth.uid()).
Migrations 0001 -> 0002 -> 0003 applied in order from an empty database.
49 checks, realistic seller/buyer/admin/other accounts: **49/49 pass**
(extended to 55/55 in the final permission audit below)
after fixing three bugs the first run caught (anon helper execute grants,
orders<->order_items policy recursion via definer helpers, admin payments
grant). Covered: anon catalogue visibility (draft hidden), buyer own
orders/items/entitlements, storage_key column denial, role-escalation
denied on profiles and users, seller ownership + self-verify denial,
admin reads, payments/paddle_events privacy, entitled-only reviews,
private bucket + direct storage denial, duplicate/email-less signup,
RLS on every table, explicit grants. Harness shims (not migration
changes): pgcrypto extension line skipped (core gen_random_uuid),
storage.objects select grant mimicking Supabase defaults.
Real project untouched; applying there needs separate owner approval.

## Final permission audit (25 Dec 2026, owner review)

Two tightenings applied to 0003 before any real-project apply:
1. Blanket `GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA private` replaced
   with explicit per-function EXECUTE grants for the eight policy helpers
   only; `touch_updated_at` and any future private function stay unexposed.
2. `course_lessons` INSERT/UPDATE changed from table-level to column-level
   (module_id, title, duration_seconds, is_preview, sort_order):
   `video_storage_key` is now neither client-readable nor client-writable;
   it is set server-side after upload.
Disposable suite extended with seller lesson-key tests (read/insert/update
denied, metadata insert/update/delete works) and re-run from an empty
database: **55/55 pass**, all prior role tests unchanged.

## Visibility-policy audit (25 Dec 2026, owner review)

1. **Unlisted products were discoverable**: `products_select` allowed
   `visibility <> 'draft'`, so anonymous marketplace queries returned
   `published_unlisted` rows. RLS cannot distinguish a listing query from
   a direct-URL lookup, so the policy now allows only
   `published_listed` (plus owner/entitled/admin), and direct product
   pages resolve by exact slug via `public.get_product_by_slug(text)`
   (security definer, drafts never returned). Unlisted = reachable by
   link, undiscoverable by browsing. `private.product_is_public` now
   means listed-only, which also tightens product_versions/course_modules;
   entitled buyers keep access to unlisted purchases.
2. **Draft-course preview lessons were public**: `course_lessons_select`
   allowed `is_preview` regardless of parent visibility. Preview now
   requires the parent product to be published_listed; owner/entitled/
   admin paths unchanged.
Negative tests added (anon marketplace excludes unlisted, RPC returns
unlisted by slug but never draft, draft preview hidden, published
preview visible, seller/entitled access retained). Full suite re-run
from an empty disposable database: **62/62 pass**.
