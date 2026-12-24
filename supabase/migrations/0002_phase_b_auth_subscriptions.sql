-- Revozel Phase B: Supabase Auth identities + Paddle subscription state.
-- Additive on top of 0001. Apply after 0001 (supabase db push / SQL editor).
--
-- Design notes:
-- * public.profiles is the canonical identity/role table for Phase B
--   (buyer | seller | admin, default 'seller' so a new creator can use
--   Seller Studio immediately; everyone can still buy. Admin is granted
--   only by direct DB update — never from the client).
-- * The signup trigger also mirrors a row into legacy public.users (0001)
--   so existing FKs (orders, entitlements, creator_profiles) keep working.
-- * Subscription state is written ONLY by the Paddle webhook handler via
--   the service role. RLS gives users read-own access and no client writes.
-- * Entitlement is derived (view + lib/billing/entitlement.ts), never
--   stored as a client-writable flag and never from localStorage.

create extension if not exists "pgcrypto";

-- 1. Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  display_name text,
  role text not null default 'seller' check (role in ('buyer', 'seller', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Paddle customer mapping (one Paddle customer per Revozel user)
create table if not exists public.paddle_customers (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  paddle_customer_id text unique not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Subscriptions (webhook-written mirror of Paddle state)
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  paddle_subscription_id text unique not null,
  paddle_customer_id text,
  price_id text not null,
  plan text not null check (plan in ('creator_pro', 'studio')),
  status text not null check (status in ('active', 'trialing', 'past_due', 'paused', 'canceled')),
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  scheduled_change jsonb,
  -- Ordering guard: occurred_at of the last event applied to this row.
  last_event_occurred_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists subscriptions_user_id_idx on public.subscriptions(user_id);
create index if not exists subscriptions_status_idx on public.subscriptions(status);
create index if not exists subscriptions_paddle_customer_idx on public.subscriptions(paddle_customer_id);

-- 4. Webhook event log (idempotency: insert event_id first, process once)
create table if not exists public.paddle_events (
  event_id text primary key,
  event_type text not null,
  occurred_at timestamptz not null,
  payload jsonb not null,
  processed_at timestamptz,
  processing_result text,
  created_at timestamptz not null default now()
);
create index if not exists paddle_events_type_idx on public.paddle_events(event_type);
create index if not exists paddle_events_occurred_idx on public.paddle_events(occurred_at);

-- 5. Entitlement view: highest currently-entitled plan per user.
-- Mirrors lib/billing/entitlement.ts (active/trialing; canceled-until-period-
-- end; past_due 7-day grace after period end).
create or replace view public.user_entitlements
with (security_invoker = true) as
select distinct on (s.user_id)
  s.user_id,
  s.plan,
  s.status,
  s.current_period_end,
  s.cancel_at_period_end
from public.subscriptions s
where
  s.status in ('active', 'trialing')
  or (s.status = 'canceled' and s.cancel_at_period_end
      and s.current_period_end is not null and s.current_period_end > now())
  or (s.status = 'past_due'
      and (s.current_period_end is null
           or now() <= s.current_period_end + interval '7 days'))
order by s.user_id,
  case s.plan when 'studio' then 2 when 'creator_pro' then 1 else 0 end desc;

-- 6. Auto-create profile (+ legacy users mirror) on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'display_name', new.raw_user_meta_data ->> 'full_name')
  )
  on conflict (id) do nothing;

  -- Legacy 0001 table mirror (role vocabulary differs: creator ~ seller).
  insert into public.users (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'display_name', new.raw_user_meta_data ->> 'full_name', ''),
    'creator'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Backfill profiles for any pre-existing auth users (idempotent).
insert into public.profiles (id, email, display_name)
select id, coalesce(email, ''),
       coalesce(raw_user_meta_data ->> 'display_name', raw_user_meta_data ->> 'full_name')
from auth.users
on conflict (id) do nothing;

-- 7. Row Level Security: read-own only; writes via service role only.
alter table public.profiles enable row level security;
alter table public.paddle_customers enable row level security;
alter table public.subscriptions enable row level security;
alter table public.paddle_events enable row level security;

drop policy if exists "Users can read own profile (phase b)" on public.profiles;
create policy "Users can read own profile (phase b)"
  on public.profiles for select using (id = auth.uid());

-- Display name self-edit only; role changes require service role / SQL.
drop policy if exists "Users can update own display name" on public.profiles;
create policy "Users can update own display name"
  on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));

drop policy if exists "Users can read own paddle customer" on public.paddle_customers;
create policy "Users can read own paddle customer"
  on public.paddle_customers for select using (user_id = auth.uid());

drop policy if exists "Users can read own subscriptions" on public.subscriptions;
create policy "Users can read own subscriptions"
  on public.subscriptions for select using (user_id = auth.uid());

-- paddle_events: no client policies at all (service role only).
