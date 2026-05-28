create extension if not exists pgcrypto;

create table if not exists public.gender_votes (
  id uuid primary key default gen_random_uuid(),
  name text null,
  guess text not null check (guess in ('boy', 'girl')),
  created_at timestamp with time zone not null default now(),
  user_agent text null,
  ip_hash text null
);

alter table public.gender_votes enable row level security;

drop policy if exists "Allow public read gender votes" on public.gender_votes;
create policy "Allow public read gender votes"
on public.gender_votes
for select
to anon, authenticated
using (true);

drop policy if exists "Allow public insert gender votes" on public.gender_votes;
create policy "Allow public insert gender votes"
on public.gender_votes
for insert
to anon, authenticated
with check (guess in ('boy', 'girl'));

create index if not exists gender_votes_created_at_idx
on public.gender_votes (created_at desc);

create index if not exists gender_votes_guess_idx
on public.gender_votes (guess);
