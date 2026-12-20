-- ============================================================================
-- Little Steps Pre-Primary School - Supabase Database Schema
-- ============================================================================
-- Run this SQL once in your Supabase project:
--   Dashboard -> SQL Editor -> New query -> Paste & Run
-- ============================================================================

-- 1. Admission Enquiries
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  parent_name text not null,
  child_name text not null,
  age_class text not null,
  phone text not null,
  callback_time text not null,
  message text default '',
  consent boolean not null default true,
  status text not null default 'new' check (status in ('new', 'contacted', 'enrolled')),
  created_at timestamptz not null default now()
);

-- 2. Announcements / Notice Board
create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title_en text not null,
  title_ml text not null default '',
  body_en text not null,
  body_ml text not null default '',
  category text not null default 'general' check (category in ('admission', 'event', 'general', 'academic')),
  icon text not null default 'megaphone',
  date_label text not null default '',
  meta_label text default '',
  pinned boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Gallery Items
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  src text not null,
  alt_en text not null,
  alt_ml text not null default '',
  caption_en text not null,
  caption_ml text not null default '',
  category text not null default 'classrooms' check (category in ('classrooms', 'play', 'activities', 'events')),
  created_at timestamptz not null default now()
);

-- 4. Enable Row Level Security (RLS)
alter table public.enquiries enable row level security;
alter table public.notices enable row level security;
alter table public.gallery_items enable row level security;

-- NOTE: These policies allow the publishable/anon key to read & manage the
-- school's public notices, gallery items, and admission enquiries directly
-- from the admin dashboard. For stricter production security, lock write/delete
-- policies down to `authenticated` users once Supabase Auth accounts are created.

drop policy if exists "Allow public read notices" on public.notices;
create policy "Allow public read notices" on public.notices for select using (true);
drop policy if exists "Allow manage notices" on public.notices;
create policy "Allow manage notices" on public.notices for all using (true) with check (true);

drop policy if exists "Allow public read gallery" on public.gallery_items;
create policy "Allow public read gallery" on public.gallery_items for select using (true);
drop policy if exists "Allow manage gallery" on public.gallery_items;
create policy "Allow manage gallery" on public.gallery_items for all using (true) with check (true);

drop policy if exists "Allow insert enquiries" on public.enquiries;
create policy "Allow insert enquiries" on public.enquiries for insert with check (true);
drop policy if exists "Allow read enquiries" on public.enquiries;
create policy "Allow read enquiries" on public.enquiries for select using (true);
drop policy if exists "Allow update enquiries" on public.enquiries;
create policy "Allow update enquiries" on public.enquiries for update using (true) with check (true);
drop policy if exists "Allow delete enquiries" on public.enquiries;
create policy "Allow delete enquiries" on public.enquiries for delete using (true);

-- 5. Site-Wide & Footer Settings (single row id = 'default')
create table if not exists public.site_settings (
  id text primary key default 'default',
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop policy if exists "Allow public read site_settings" on public.site_settings;
create policy "Allow public read site_settings" on public.site_settings for select using (true);
drop policy if exists "Allow manage site_settings" on public.site_settings;
create policy "Allow manage site_settings" on public.site_settings for all using (true) with check (true);
