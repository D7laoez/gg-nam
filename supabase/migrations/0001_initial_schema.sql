-- PROMPTVERSE initial schema
-- Applied to the existing Supabase project without altering Nabd Market tables.
create extension if not exists pgcrypto;

create table if not exists public.prompts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid null references auth.users(id) on delete set null,
  slug text not null unique,
  title text not null check (char_length(title) between 4 and 90),
  description text not null check (char_length(description) between 12 and 280),
  body text not null check (char_length(body) between 20 and 20000),
  type text not null check (type in ('text','image','video','audio','code','business','other')),
  language text not null default 'ar' check (language in ('ar','en','mixed')),
  models text[] not null default '{}',
  tags text[] not null default '{}',
  status text not null default 'pending' check (status in ('pending','published','hidden','rejected')),
  copies bigint not null default 0 check (copies >= 0),
  likes bigint not null default 0 check (likes >= 0),
  anonymous_claim_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists prompts_published_created_idx
  on public.prompts (created_at desc) where status = 'published';
create index if not exists prompts_type_idx
  on public.prompts (type) where status = 'published';
create index if not exists prompts_models_gin_idx on public.prompts using gin (models);
create index if not exists prompts_tags_gin_idx on public.prompts using gin (tags);
create index if not exists prompts_search_idx
  on public.prompts using gin (to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(description,'') || ' ' || coalesce(body,'')));

alter table public.prompts enable row level security;

drop policy if exists "Anyone can read published prompts" on public.prompts;
create policy "Anyone can read published prompts"
  on public.prompts for select to anon, authenticated
  using (status = 'published');

-- No public INSERT/UPDATE/DELETE policy is created yet.
-- Public publishing must remain disabled until CAPTCHA and durable server-side rate limiting are deployed.
revoke all on table public.prompts from anon, authenticated;
grant select on table public.prompts to anon, authenticated;

-- Reserved for a trusted server-side copy counter; not exposed to anon/authenticated clients.
create or replace function public.increment_prompt_copies(prompt_slug text)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.prompts
  set copies = copies + 1, updated_at = now()
  where slug = prompt_slug and status = 'published';
$$;
revoke all on function public.increment_prompt_copies(text) from public, anon, authenticated;
