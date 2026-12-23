-- Revozel Core Relational Schema & Row Level Security (Supabase / PostgreSQL)
-- Apply via Supabase CLI: supabase db push

create extension if not exists "pgcrypto";

-- 1. Users / Profiles (extends auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null,
  role text not null default 'buyer' check (role in ('buyer', 'creator', 'admin')),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Creator Profiles
create table if not exists public.creator_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  handle text unique not null,
  display_name text not null,
  headline text,
  bio text,
  about text,
  location text,
  skills text[] not null default '{}',
  specialties text[] not null default '{}',
  socials jsonb not null default '{}'::jsonb,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Stores (1:1 personal creator storefront)
create table if not exists public.stores (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null unique references public.creator_profiles(id) on delete cascade,
  store_name text not null,
  store_slug text unique not null,
  theme text not null default 'editorial-ivory' check (theme in ('editorial-ivory', 'evergreen-studio', 'sage-minimal')),
  cover_image_url text,
  profile_image_url text,
  sections jsonb not null default '[]'::jsonb,
  featured_product_ids uuid[] not null default '{}',
  is_published boolean not null default false,
  seo_title text,
  seo_description text,
  updated_at timestamptz not null default now()
);

-- 4. Product Categories
create table if not exists public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  slug text unique not null,
  description text,
  sort_order int not null default 0
);

-- 5. Products (single shared record powering storefront + marketplace + direct URL)
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.creator_profiles(id) on delete cascade,
  category_id uuid references public.product_categories(id) on delete set null,
  title text not null,
  slug text unique not null,
  summary text not null,
  description text not null default '',
  product_type text not null check (
    product_type in ('system', 'digital_download', 'creative_asset', 'course', 'developer_tool', 'service', 'membership')
  ),
  price_inr numeric(12, 2) not null default 0 check (price_inr >= 0),
  compare_at_price_inr numeric(12, 2),
  currency text not null default 'INR',
  visibility text not null default 'draft' check (visibility in ('draft', 'published_listed', 'published_unlisted')),
  is_featured boolean not null default false,
  media jsonb not null default '[]'::jsonb,
  tags text[] not null default '{}',
  version text not null default 'v1.0.0',
  licence text not null default 'Standard Licence',
  delivery_method text not null default 'Instant download',
  system_specs jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Product Files (private bucket object keys — NEVER expose raw keys publicly)
create table if not exists public.product_files (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  file_name text not null,
  storage_bucket text not null default 'revozel-private-assets',
  storage_key text not null,
  mime_type text,
  size_bytes bigint,
  created_at timestamptz not null default now()
);

-- 7. Product Versions / Changelogs
create table if not exists public.product_versions (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  version text not null,
  release_notes text not null,
  released_at timestamptz not null default now()
);

-- 8. Orders & Order Items
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid references public.users(id) on delete set null,
  buyer_email text not null,
  currency text not null default 'INR',
  total_amount numeric(12, 2) not null check (total_amount >= 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'refunded')),
  provider text,
  provider_order_id text unique,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  offer_type text not null default 'self_install' check (offer_type in ('self_install', 'assisted_install')),
  unit_price numeric(12, 2) not null check (unit_price >= 0)
);

-- 9. Payments & Webhook Idempotency Log
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text not null,
  provider_payment_id text unique not null,
  webhook_event_id text unique not null,
  amount numeric(12, 2) not null,
  currency text not null default 'INR',
  status text not null,
  raw_payload jsonb,
  created_at timestamptz not null default now()
);

-- 10. Product Entitlements (verified server-side before signing download URLs)
create table if not exists public.product_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  unique (user_id, product_id)
);

-- 11. Courses & Lessons
create table if not exists public.course_modules (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  title text not null,
  sort_order int not null default 0
);

create table if not exists public.course_lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.course_modules(id) on delete cascade,
  title text not null,
  video_storage_key text,
  duration_seconds int,
  is_preview boolean not null default false,
  sort_order int not null default 0
);

-- 12. Reviews, Payouts, Support Requests & Moderation Reports
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique (product_id, user_id)
);

create table if not exists public.payouts (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.creator_profiles(id) on delete restrict,
  amount numeric(12, 2) not null check (amount > 0),
  currency text not null default 'INR',
  status text not null default 'pending' check (status in ('pending', 'processing', 'paid', 'failed')),
  provider_transfer_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.support_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  subject text not null,
  message text not null,
  status text not null default 'open' check (status in ('open', 'in_progress', 'resolved')),
  created_at timestamptz not null default now()
);

-- =====================================================================
-- Row Level Security (RLS)
-- =====================================================================
alter table public.users enable row level security;
alter table public.creator_profiles enable row level security;
alter table public.stores enable row level security;
alter table public.products enable row level security;
alter table public.product_files enable row level security;
alter table public.orders enable row level security;
alter table public.product_entitlements enable row level security;
alter table public.reviews enable row level security;
alter table public.payouts enable row level security;
alter table public.support_requests enable row level security;

-- Public read access for published stores & listed products
create policy "Public can read published stores"
  on public.stores for select using (is_published = true);

create policy "Creators can manage own store"
  on public.stores for all
  using (creator_id in (select id from public.creator_profiles where user_id = auth.uid()));

create policy "Public can read listed products"
  on public.products for select using (visibility = 'published_listed');

create policy "Creators can manage own products"
  on public.products for all
  using (creator_id in (select id from public.creator_profiles where user_id = auth.uid()));

-- Paid file metadata only visible to owners or entitled buyers
create policy "Entitled users or owners can read product files"
  on public.product_files for select
  using (
    product_id in (
      select p.id from public.products p
      join public.creator_profiles cp on cp.id = p.creator_id
      where cp.user_id = auth.uid()
    )
    or product_id in (
      select product_id from public.product_entitlements
      where user_id = auth.uid() and revoked_at is null
    )
  );

create policy "Buyers can read own orders"
  on public.orders for select using (buyer_id = auth.uid());

create policy "Buyers can read own entitlements"
  on public.product_entitlements for select using (user_id = auth.uid());

create policy "Users can read own profile"
  on public.users for select using (id = auth.uid());

create policy "Users can update own profile"
  on public.users for update using (id = auth.uid());

create policy "Creators can read own payouts"
  on public.payouts for select
  using (creator_id in (select id from public.creator_profiles where user_id = auth.uid()));

-- Private storage bucket setup (run via Supabase Dashboard or CLI)
-- insert into storage.buckets (id, name, public) values ('revozel-private-assets', 'revozel-private-assets', false) on conflict do nothing;
