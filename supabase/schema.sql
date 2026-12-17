-- Orange Food Expert database schema (Supabase / PostgreSQL)
create extension if not exists pgcrypto;
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 category text not null,
 description text default '',
 price numeric(10,2),
 image text,
 available boolean not null default true,
 stock integer,
 created_at timestamptz not null default now()
);
create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 customer_name text not null,
 phone text not null,
 address text not null,
 fulfillment text not null default 'delivery',
 items jsonb not null,
 total numeric(10,2) not null default 0,
 notes text default '',
 status text not null default 'pending' check (status in ('pending','confirmed','preparing','ready','completed','cancelled')),
 created_at timestamptz not null default now()
);
alter table public.products enable row level security;
alter table public.orders enable row level security;
-- Public storefront can read available products.
create policy "Public can read available products" on public.products
 for select using (available = true);
-- Orders are created through the server API. Keep direct anonymous table access disabled.
-- Add authenticated admin policies only after setting up Supabase Auth and admin roles.
