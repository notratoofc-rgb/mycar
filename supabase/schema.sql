-- MyCar — Supabase schema, RLS, and profile bootstrap
-- Run in Supabase Dashboard → SQL Editor → New query → Paste → Run

-- Extensions
create extension if not exists "pgcrypto";

-- Profiles (1:1 with auth.users)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text,
  created_at timestamptz not null default now()
);

-- Customers (includes follow_up_date for the "Hoje" screen)
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  phone text not null,
  birthday date,
  car_purchase_date date,
  notes text,
  follow_up_date date,
  created_at timestamptz not null default now()
);

create index customers_user_id_idx on public.customers (user_id);

-- Vehicles
create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  model text not null,
  year integer not null,
  price numeric not null,
  created_at timestamptz not null default now()
);

create index vehicles_user_id_idx on public.vehicles (user_id);

-- Auto-create profile when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(coalesce(new.email, ''), '@', 1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.customers enable row level security;
alter table public.vehicles enable row level security;

-- Profiles: own row only
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Customers: CRUD own rows
create policy "customers_select_own"
  on public.customers for select
  using (auth.uid() = user_id);

create policy "customers_insert_own"
  on public.customers for insert
  with check (auth.uid() = user_id);

create policy "customers_update_own"
  on public.customers for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "customers_delete_own"
  on public.customers for delete
  using (auth.uid() = user_id);

-- Vehicles: CRUD own rows
create policy "vehicles_select_own"
  on public.vehicles for select
  using (auth.uid() = user_id);

create policy "vehicles_insert_own"
  on public.vehicles for insert
  with check (auth.uid() = user_id);

create policy "vehicles_update_own"
  on public.vehicles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "vehicles_delete_own"
  on public.vehicles for delete
  using (auth.uid() = user_id);
