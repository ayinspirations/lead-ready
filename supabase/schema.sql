-- LEAD – Supabase schema. Run once in the Supabase SQL editor (or `supabase db push`).
-- Every row belongs to exactly one user; row-level security keeps data private.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.trainings (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  case_id text not null,
  mode text not null,
  status text not null,
  overall numeric,
  data jsonb not null,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists trainings_user_started_idx on public.trainings (user_id, started_at desc);

alter table public.profiles enable row level security;
alter table public.trainings enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "own trainings" on public.trainings;
create policy "own trainings" on public.trainings
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
