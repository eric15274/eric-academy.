-- ERIC ACADEMY : à exécuter une seule fois dans Supabase > SQL Editor.
create table if not exists public.courses (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.game_results (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  correct integer not null default 0,
  total integer not null default 0,
  points integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.courses enable row level security;
alter table public.game_results enable row level security;

drop policy if exists "Users manage own courses" on public.courses;
create policy "Users manage own courses" on public.courses
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage own results" on public.game_results;
create policy "Users manage own results" on public.game_results
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update, delete on public.courses to authenticated;
grant select, insert, update, delete on public.game_results to authenticated;
