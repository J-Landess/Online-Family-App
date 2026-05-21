-- Family Dispatch • Extensions (Slice 5) tables + permissive staging policies

create table if not exists public.expenses (
  id text primary key,
  amount numeric(12, 2) not null,
  category text not null,
  spent_on date not null,
  user_slug text not null,
  household_id text not null references public.households (id),
  notes text,
  shared boolean not null default true,
  inserted_at timestamptz not null default now ()
);

create table if not exists public.driving_lessons (
  id text primary key,
  lesson_date date not null,
  instructor text not null,
  hours numeric not null,
  topic text not null,
  skills text[] not null default '{}'::text[],
  notes text,
  inserted_at timestamptz not null default now ()
);

create table if not exists public.free_items (
  id text primary key,
  title text not null,
  description text,
  location text,
  posted_by_slug text not null,
  claimed_by_slug text,
  inserted_at timestamptz not null default now ()
);

create table if not exists public.anonymous_posts (
  id text primary key,
  author_id uuid not null references auth.users (id),
  body text not null,
  flagged boolean not null default false,
  created_at timestamptz not null default now ()
);

create table if not exists public.anonymous_comments (
  id text primary key,
  post_id text not null references public.anonymous_posts (id) on delete cascade,
  author_id uuid not null references auth.users (id),
  body text not null,
  created_at timestamptz not null default now ()
);

create table if not exists public.health_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now ()
);

create table if not exists public.medications (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  inserted_at timestamptz not null default now ()
);

create table if not exists public.doctors (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  inserted_at timestamptz not null default now ()
);

create table if not exists public.health_audit_log (
  id bigserial primary key,
  actor uuid references auth.users (id),
  subject_table text not null,
  subject_id text,
  action text not null,
  diff jsonb,
  logged_at timestamptz not null default now ()
);

alter table public.expenses enable row level security;
alter table public.driving_lessons enable row level security;
alter table public.free_items enable row level security;
alter table public.anonymous_posts enable row level security;
alter table public.anonymous_comments enable row level security;
alter table public.health_profiles enable row level security;
alter table public.medications enable row level security;
alter table public.doctors enable row level security;
alter table public.health_audit_log enable row level security;

create policy expenses_rw on public.expenses for all to authenticated using (true)
  with check (true);
create policy driving_rw on public.driving_lessons for all to authenticated using (true)
  with check (true);
create policy free_items_rw on public.free_items for all to authenticated using (true)
  with check (true);
create policy anon_posts_rw on public.anonymous_posts for all to authenticated using (true)
  with check (true);
create policy anon_comments_rw on public.anonymous_comments for all to authenticated using (true)
  with check (true);
create policy health_profiles_rw on public.health_profiles for all to authenticated using (true)
  with check (true);
create policy medications_rw on public.medications for all to authenticated using (true)
  with check (true);
create policy doctors_rw on public.doctors for all to authenticated using (true)
  with check (true);
create policy audit_insert on public.health_audit_log for insert to authenticated with check (auth.uid() = actor);
create policy audit_select on public.health_audit_log for select to authenticated using (true);
