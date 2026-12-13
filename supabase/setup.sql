-- Ashikur new website (separate from mdashikurrahman.vercel.app).
-- Run once in the Supabase SQL Editor of the SAME project. Safe to re-run.
-- Creates ONLY ashikur2_* tables + ashikur2-media bucket; the old site's
-- site_content / site_theme / contact_messages are untouched.
-- Admin login is shared: admin_accounts / admin_sessions already exist
-- (same email + password as the old site). If they do not exist yet,
-- create them with the commented block at the bottom.

create table if not exists public.ashikur2_content (
  id int primary key check (id = 1),
  content jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.ashikur2_content enable row level security;
grant all on table public.ashikur2_content to service_role;

create table if not exists public.ashikur2_theme (
  id int primary key check (id = 1),
  theme jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.ashikur2_theme enable row level security;
grant all on table public.ashikur2_theme to service_role;

create table if not exists public.ashikur2_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.ashikur2_messages enable row level security;
grant all on table public.ashikur2_messages to service_role;
create index if not exists idx_ashikur2_messages_read
  on public.ashikur2_messages(is_read, created_at desc);

insert into storage.buckets (id, name, public)
values ('ashikur2-media', 'ashikur2-media', true)
on conflict (id) do update set public = true;

notify pgrst, 'reload schema';

-- Shared admin auth (only if missing — normally already present):
-- create table if not exists public.admin_accounts (
--   id uuid primary key default gen_random_uuid(),
--   email text unique not null, password_hash text not null,
--   created_at timestamptz not null default now());
-- create table if not exists public.admin_sessions (
--   token text primary key, email text not null,
--   expires_at bigint not null, created_at timestamptz not null default now());
-- alter table public.admin_accounts enable row level security;
-- alter table public.admin_sessions enable row level security;
-- grant all on table public.admin_accounts to service_role;
-- grant all on table public.admin_sessions to service_role;
