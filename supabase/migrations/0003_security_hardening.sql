-- Revozel 0003: security hardening (additive; apply after 0001 + 0002).
--
-- Why this exists (audit 25 Dec 2026):
-- * 0001/0002 contain NO explicit GRANTs. Since 30 Oct 2026 Supabase does
--   not auto-expose new public tables to the Data API, so anon/authenticated
--   would get 42501 permission-denied through supabase-js regardless of RLS.
-- * Six 0001 tables had RLS disabled (product_categories, product_versions,
--   order_items, payments, course_modules, course_lessons).
-- * public.users "update own profile" had no WITH CHECK and no column
--   restriction: any signed-in user could set role='admin'.
-- * creator_profiles had RLS with no policies, so every policy subquerying
--   it (stores/products/payouts owner access) returned no rows: seller
--   self-service was broken, and public storefronts could not read creator
--   profiles at all.
-- * profiles update policy subqueried profiles itself (RLS recursion,
--   SQLSTATE 42P17). Replaced with column-level grants.
-- * No admin policies, no buyer order-item access, no seller order access,
--   no reviews/support policies, storage bucket only a comment.
--
-- Model: grants decide whether a role can touch a table; RLS decides rows.
-- service_role (secret key) bypasses RLS and is the only writer of billing,
-- orders, payments and entitlements. Direct storage access is denied to
-- anon/authenticated; downloads go through server-signed URLs only.

-- ---------------------------------------------------------------- helpers
-- Security-definer helpers live in a private schema (not Data-API exposed)
-- so policies never recurse into RLS-protected tables.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to anon, authenticated, service_role;

create or replace function private.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.profiles
                     where id = (select auth.uid()) and role = 'admin') $$;

create or replace function private.my_creator_id()
returns uuid language sql stable security definer set search_path = ''
as $$ select id from public.creator_profiles
      where user_id = (select auth.uid()) $$;

create or replace function private.creator_has_published_store(cid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.stores
                     where creator_id = cid and is_published) $$;

create or replace function private.owns_product(pid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.products p
                     join public.creator_profiles cp on cp.id = p.creator_id
                     where p.id = pid and cp.user_id = (select auth.uid())) $$;

-- "Public" means discoverable: published AND listed. published_unlisted
-- products are direct-link only (see get_product_by_slug below) and must
-- never surface in marketplace/listing queries.
create or replace function private.product_is_public(pid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.products
                     where id = pid and visibility = 'published_listed') $$;

create or replace function private.has_entitlement(pid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.product_entitlements
                     where product_id = pid and user_id = (select auth.uid())
                       and revoked_at is null) $$;

create or replace function private.order_has_my_product(oid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.order_items oi
                     join public.products p on p.id = oi.product_id
                     join public.creator_profiles cp on cp.id = p.creator_id
                     where oi.order_id = oid
                       and cp.user_id = (select auth.uid())) $$;

create or replace function private.is_my_order(oid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.orders
                     where id = oid and buyer_id = (select auth.uid())) $$;

-- Helpers only ever read auth.uid()-scoped facts, so anon execute is safe
-- and required: anon-facing policies call them. Explicit per-function
-- grants only (no blanket ALL FUNCTIONS): future private functions are
-- not exposed by default. touch_updated_at is deliberately excluded.
revoke execute on all functions in schema private from public, anon, authenticated;
grant execute on function
  private.is_admin(),
  private.my_creator_id(),
  private.creator_has_published_store(uuid),
  private.owns_product(uuid),
  private.product_is_public(uuid),
  private.has_entitlement(uuid),
  private.order_has_my_product(uuid),
  private.is_my_order(uuid)
to anon, authenticated, service_role;

-- ------------------------------------------------------------- signup fix
-- Phone/OAuth signups may have no email: '' violated the unique constraint
-- on the second such user and aborted signup. Allow NULL email.
alter table public.profiles alter column email drop not null;
alter table public.users    alter column email drop not null;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, nullif(new.email, ''),
          coalesce(new.raw_user_meta_data ->> 'display_name',
                   new.raw_user_meta_data ->> 'full_name'))
  on conflict do nothing;
  insert into public.users (id, email, full_name, role)
  values (new.id, nullif(new.email, ''),
          coalesce(new.raw_user_meta_data ->> 'display_name',
                   new.raw_user_meta_data ->> 'full_name', ''),
          'creator')
  on conflict do nothing;
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- updated_at maintenance
create or replace function private.touch_updated_at()
returns trigger language plpgsql set search_path = ''
as $$ begin new.updated_at = now(); return new; end; $$;
do $$
declare t text;
begin
  foreach t in array array['users','stores','products','profiles',
                           'paddle_customers','subscriptions']
  loop
    execute format('drop trigger if exists touch_updated_at on public.%I', t);
    execute format('create trigger touch_updated_at before update on public.%I
                    for each row execute function private.touch_updated_at()', t);
  end loop;
end $$;

-- ------------------------------------------------------- RLS on EVERY table
alter table public.users                enable row level security;
alter table public.creator_profiles     enable row level security;
alter table public.stores               enable row level security;
alter table public.product_categories   enable row level security;
alter table public.products             enable row level security;
alter table public.product_files        enable row level security;
alter table public.product_versions     enable row level security;
alter table public.orders               enable row level security;
alter table public.order_items          enable row level security;
alter table public.payments             enable row level security;
alter table public.product_entitlements enable row level security;
alter table public.course_modules       enable row level security;
alter table public.course_lessons       enable row level security;
alter table public.reviews              enable row level security;
alter table public.payouts              enable row level security;
alter table public.support_requests     enable row level security;
alter table public.profiles             enable row level security;
alter table public.paddle_customers     enable row level security;
alter table public.subscriptions        enable row level security;
alter table public.paddle_events        enable row level security;

-- ------------------------------------------- explicit grants (least privilege)
-- Start from zero for client roles on every table, then grant deliberately.
revoke all on all tables in schema public from anon, authenticated;
grant select, insert, update, delete on all tables in schema public to service_role;
grant select on public.user_entitlements to authenticated, service_role;

-- Public catalogue (logged-out storefront/marketplace browsing)
grant select on public.creator_profiles, public.stores,
                public.product_categories, public.products,
                public.product_versions, public.reviews,
                public.course_modules to anon, authenticated;
-- course_lessons: never expose video_storage_key to client roles
grant select (id, module_id, title, duration_seconds, is_preview, sort_order)
  on public.course_lessons to anon, authenticated;

-- Signed-in self-service
grant select on public.users, public.profiles to authenticated;
grant update (full_name, avatar_url) on public.users to authenticated;
grant update (display_name) on public.profiles to authenticated;
-- creator_profiles: is_verified/user_id are never client-writable
grant insert (user_id, handle, display_name, headline, bio, about, location,
              skills, specialties, socials),
      update (handle, display_name, headline, bio, about, location,
              skills, specialties, socials),
      delete on public.creator_profiles to authenticated;
grant insert, update, delete on public.stores,
  public.products, public.product_versions, public.course_modules
  to authenticated;
-- course_lessons writes: metadata only. video_storage_key is set
-- server-side after upload and is never client-readable or writable.
grant insert (module_id, title, duration_seconds, is_preview, sort_order),
      update (module_id, title, duration_seconds, is_preview, sort_order),
      delete on public.course_lessons to authenticated;
-- product_files: storage_key/bucket stay server-side only
-- rows are created server-side after upload (storage_key is server-only)
grant select (id, product_id, file_name, mime_type, size_bytes, created_at),
      delete on public.product_files to authenticated;
grant select on public.orders, public.order_items,
  public.product_entitlements, public.payouts,
  public.paddle_customers, public.subscriptions to authenticated;
grant insert, update, delete on public.reviews to authenticated;
grant select, insert on public.support_requests to authenticated;
grant update (subject, message) on public.support_requests to authenticated;
grant select on public.payments to authenticated; -- policy: admin only
-- paddle_events: no client grants at all (service role only).
-- Admin table writes go through the service role / SQL, not client grants,
-- except the admin policies below on already-granted tables.

-- ------------------------------------------------------------ drop old policies
drop policy if exists "Public can read published stores" on public.stores;
drop policy if exists "Creators can manage own store" on public.stores;
drop policy if exists "Public can read listed products" on public.products;
drop policy if exists "Creators can manage own products" on public.products;
drop policy if exists "Entitled users or owners can read product files" on public.product_files;
drop policy if exists "Buyers can read own orders" on public.orders;
drop policy if exists "Buyers can read own entitlements" on public.product_entitlements;
drop policy if exists "Users can read own profile" on public.users;
drop policy if exists "Users can update own profile" on public.users;
drop policy if exists "Creators can read own payouts" on public.payouts;
drop policy if exists "Users can update own display name" on public.profiles;

-- ---------------------------------------------------------------- policies
-- Identity: read/update own row; role/email/id are not client-writable
-- (column grants above), so no privilege escalation path remains.
create policy users_select_own on public.users for select to authenticated
  using (id = (select auth.uid()) or private.is_admin());
create policy users_update_own on public.users for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy profiles_update_own on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
-- profiles_select_own / paddle_customers / subscriptions read-own: kept from 0002.

-- Creator profiles: public only once their store is published.
create policy creator_profiles_select on public.creator_profiles for select
  to anon, authenticated
  using (private.creator_has_published_store(id)
         or user_id = (select auth.uid()) or private.is_admin());
create policy creator_profiles_insert_own on public.creator_profiles
  for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy creator_profiles_update_own on public.creator_profiles
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy creator_profiles_delete_own on public.creator_profiles
  for delete to authenticated using (user_id = (select auth.uid()));

-- Stores / products: public catalogue + owner management + admin read.
create policy stores_select on public.stores for select to anon, authenticated
  using (is_published or creator_id = private.my_creator_id()
         or private.is_admin());
create policy stores_write_own on public.stores for all to authenticated
  using (creator_id = private.my_creator_id())
  with check (creator_id = private.my_creator_id());

create policy products_select on public.products for select to anon, authenticated
  using (visibility = 'published_listed'
         or creator_id = private.my_creator_id()
         or private.has_entitlement(id)
         or private.is_admin());
create policy products_write_own on public.products for all to authenticated
  using (creator_id = private.my_creator_id())
  with check (creator_id = private.my_creator_id());

create policy categories_select on public.product_categories for select
  to anon, authenticated using (true);

create policy product_versions_select on public.product_versions for select
  to anon, authenticated
  using (private.product_is_public(product_id) or private.owns_product(product_id)
         or private.has_entitlement(product_id) or private.is_admin());
create policy product_versions_write_own on public.product_versions for all
  to authenticated using (private.owns_product(product_id))
  with check (private.owns_product(product_id));

create policy product_files_select on public.product_files for select
  to authenticated
  using (private.owns_product(product_id) or private.has_entitlement(product_id)
         or private.is_admin());
create policy product_files_write_own on public.product_files for all
  to authenticated using (private.owns_product(product_id))
  with check (private.owns_product(product_id));

-- Orders: buyer reads own; seller reads orders containing their products;
-- writes are service-role only (verified payment webhooks).
create policy orders_select on public.orders for select to authenticated
  using (buyer_id = (select auth.uid()) or private.is_admin()
         or private.order_has_my_product(id));
create policy order_items_select on public.order_items for select
  to authenticated
  using (private.owns_product(product_id) or private.is_admin()
         or private.is_my_order(order_id));
create policy entitlements_select on public.product_entitlements for select
  to authenticated
  using (user_id = (select auth.uid()) or private.owns_product(product_id)
         or private.is_admin());
create policy payments_select_admin on public.payments for select
  to authenticated using (private.is_admin());

-- Courses: structure public for published products; lesson rows public only
-- for previews, otherwise entitled/owner/admin (key column never granted).
create policy course_modules_select on public.course_modules for select
  to anon, authenticated
  using (private.product_is_public(product_id) or private.owns_product(product_id)
         or private.has_entitlement(product_id) or private.is_admin());
create policy course_modules_write_own on public.course_modules for all
  to authenticated using (private.owns_product(product_id))
  with check (private.owns_product(product_id));
create policy course_lessons_select on public.course_lessons for select
  to anon, authenticated
  using ((is_preview and exists (select 1 from public.course_modules m
                                 where m.id = course_lessons.module_id
                                   and private.product_is_public(m.product_id)))
         or private.is_admin()
         or exists (select 1 from public.course_modules m
                    where m.id = course_lessons.module_id
                      and (private.owns_product(m.product_id)
                           or private.has_entitlement(m.product_id))));
create policy course_lessons_write_own on public.course_lessons for all
  to authenticated
  using (exists (select 1 from public.course_modules m
                 where m.id = course_lessons.module_id
                   and private.owns_product(m.product_id)))
  with check (exists (select 1 from public.course_modules m
                      where m.id = course_lessons.module_id
                        and private.owns_product(m.product_id)));

-- Reviews: public read; only entitled buyers can review; own-row edits.
create policy reviews_select on public.reviews for select
  to anon, authenticated using (true);
create policy reviews_insert_entitled on public.reviews for insert
  to authenticated
  with check (user_id = (select auth.uid()) and private.has_entitlement(product_id));
create policy reviews_update_own on public.reviews for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy reviews_delete_own on public.reviews for delete to authenticated
  using (user_id = (select auth.uid()) or private.is_admin());

create policy payouts_select on public.payouts for select to authenticated
  using (creator_id = private.my_creator_id() or private.is_admin());

create policy support_select on public.support_requests for select
  to authenticated
  using (user_id = (select auth.uid()) or private.is_admin());
create policy support_insert_own on public.support_requests for insert
  to authenticated with check (user_id = (select auth.uid()));
create policy support_update_own on public.support_requests for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- ------------------------------------------------------------- storage
-- Private bucket; NO storage.objects policies for anon/authenticated, so
-- direct Data-API/storage access is denied. Server (secret key) mints
-- short-lived signed URLs after entitlement checks.
insert into storage.buckets (id, name, public)
values ('revozel-private-assets', 'revozel-private-assets', false)
on conflict (id) do update set public = false;

-- ---------------------------------------------------------------- indexes
create index if not exists products_creator_idx on public.products(creator_id);
create index if not exists products_category_idx on public.products(category_id);
create index if not exists product_files_product_idx on public.product_files(product_id);
create index if not exists orders_buyer_idx on public.orders(buyer_id);
create index if not exists order_items_order_idx on public.order_items(order_id);
create index if not exists order_items_product_idx on public.order_items(product_id);
create index if not exists entitlements_product_idx on public.product_entitlements(product_id);
create index if not exists reviews_product_idx on public.reviews(product_id);
create index if not exists payouts_creator_idx on public.payouts(creator_id);

-- ------------------------------------------------- direct product URLs
-- RLS cannot distinguish a marketplace listing query from a direct-URL
-- lookup, so published_unlisted rows are excluded from the products
-- SELECT policy entirely. The direct product page resolves by exact slug
-- through this function instead: unlisted products stay reachable by link
-- but undiscoverable by browsing/searching the table. Drafts never return.
create or replace function public.get_product_by_slug(p_slug text)
returns setof public.products
language sql stable security definer set search_path = ''
as $$ select * from public.products
      where slug = p_slug and visibility <> 'draft' $$;
revoke execute on function public.get_product_by_slug(text) from public;
grant execute on function public.get_product_by_slug(text)
  to anon, authenticated, service_role;
