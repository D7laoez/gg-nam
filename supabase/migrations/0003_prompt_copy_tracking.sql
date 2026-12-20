-- Privacy-preserving copy analytics. Counts at most one copy per IP-derived hash,
-- per prompt, per UTC day. Only the trusted server role can call the RPC.
create table if not exists public.prompt_copy_events (
  prompt_id uuid not null references public.prompts(id) on delete cascade,
  visitor_hash text not null,
  copy_day date not null,
  created_at timestamptz not null default now(),
  primary key (prompt_id, visitor_hash, copy_day)
);
alter table public.prompt_copy_events enable row level security;
revoke all on table public.prompt_copy_events from public, anon, authenticated, service_role;

create or replace function public.record_prompt_copy(p_slug text, p_visitor_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_id uuid;
  inserted_id uuid;
begin
  select id into target_id
  from public.prompts
  where slug = p_slug and status = 'published';

  if target_id is null then
    return false;
  end if;

  insert into public.prompt_copy_events (prompt_id, visitor_hash, copy_day)
  values (target_id, p_visitor_hash, (now() at time zone 'UTC')::date)
  on conflict do nothing
  returning prompt_id into inserted_id;

  if inserted_id is null then
    return false;
  end if;

  update public.prompts
  set copies = copies + 1, updated_at = now()
  where id = target_id;

  return true;
end;
$$;

revoke all on function public.record_prompt_copy(text, text) from public, anon, authenticated;
grant execute on function public.record_prompt_copy(text, text) to service_role;
