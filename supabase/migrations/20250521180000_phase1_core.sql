-- Family Dispatch • Phase 1 (Slice 4) operational tables
-- NOTE: Policies are permissive for integration testing. Tighten before production.

create extension if not exists "pgcrypto";

-- Households ---------------------------------------------------------------
create table if not exists public.households (
  id text primary key,
  name text not null,
  has_vehicle boolean not null default false
);

insert into public.households (id, name, has_vehicle)
values ('the_house', 'The House', true),
       ('the_apt', 'The Apt', false)
on conflict (id) do nothing;

-- Profiles / membership -----------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null,
  household_id text references public.households (id),
  slug text unique
);

-- Vehicles ------------------------------------------------------------------
create table if not exists public.vehicles (
  id text primary key,
  name text not null,
  household_id text not null references public.households (id)
);

insert into public.vehicles (id, name, household_id)
values ('family-car', 'Family car', 'the_house')
on conflict (id) do nothing;

-- Calendar events -----------------------------------------------------------
create table if not exists public.calendar_events (
  id text primary key,
  title text not null,
  description text,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  location text,
  assigned_user_slugs text[] not null default '{}',
  driver_id uuid references auth.users (id),
  needs_ride boolean not null default false,
  car_required boolean not null default false,
  household_id text not null references public.households (id),
  notes text,
  priority text not null default 'normal',
  recurring_label text,
  created_by uuid references auth.users (id)
);

-- Ride requests -------------------------------------------------------------
create table if not exists public.ride_requests (
  id text primary key,
  requested_by_slug text not null,
  pickup text not null,
  destination text not null,
  arrives_by timestamptz not null,
  notes text,
  status text not null default 'pending',
  updated_at timestamptz not null default now()
);

create index if not exists ride_requests_status_idx on public.ride_requests (status);

-- Notifications -------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid (),
  kind text not null,
  title text not null,
  body text not null,
  created_at timestamptz not null default now(),
  read_at timestamptz,
  recipient_id uuid references auth.users (id),
  dedupe_key text
);

create index if not exists notifications_created_idx on public.notifications (created_at desc);

-- Shopping / chores --------------------------------------------------------
create table if not exists public.shopping_items (
  id text primary key,
  name text not null,
  quantity text not null default '1',
  requested_by_slug text not null,
  store text,
  priority text not null default 'normal',
  needed_by date,
  purchased boolean not null default false,
  household_id text not null references public.households (id),
  weekly_essential boolean not null default false,
  inserted_at timestamptz not null default now()
);

create table if not exists public.chores (
  id text primary key,
  title text not null,
  assigned_user_slug text not null,
  household_id text not null references public.households (id),
  due_date date not null,
  recurring_label text,
  notes text,
  completed boolean not null default false,
  inserted_at timestamptz not null default now ()
);

-- RLS ----------------------------------------------------------------------
alter table public.households enable row level security;
alter table public.profiles enable row level security;
alter table public.vehicles enable row level security;
alter table public.calendar_events enable row level security;
alter table public.ride_requests enable row level security;
alter table public.notifications enable row level security;
alter table public.shopping_items enable row level security;
alter table public.chores enable row level security;

create policy households_rw on public.households
  for all to authenticated using (true) with check (true);

create policy vehicles_rw on public.vehicles
  for all to authenticated using (true) with check (true);

create policy profiles_self_rw on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy calendar_rw on public.calendar_events
  for all to authenticated using (true) with check (true);

create policy rides_rw on public.ride_requests
  for all to authenticated using (true) with check (true);

create policy notifications_rw on public.notifications
  for all to authenticated using (true) with check (true);

create policy shopping_rw on public.shopping_items
  for all to authenticated using (true) with check (true);

create policy chores_rw on public.chores
  for all to authenticated using (true) with check (true);

-- Fan-out inserts when calendar rows change ----------------------------------
create or replace function public.family_dispatch_notify_calendar()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.notifications(kind,title,body)
  values ('event_time_changed', 'Calendar update', new.title);
  return new;
end;
$$;

drop trigger if exists notify_calendar_updates on public.calendar_events;
create trigger notify_calendar_updates
after insert or update on public.calendar_events
for each row execute procedure public.family_dispatch_notify_calendar();