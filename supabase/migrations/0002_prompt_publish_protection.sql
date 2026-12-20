-- Durable anonymous publishing limits. Only the trusted server role may consume a limit.
create table if not exists public.prompt_publish_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null default now(),
  request_count integer not null default 0 check (request_count >= 0)
);
alter table public.prompt_publish_limits enable row level security;
revoke all on table public.prompt_publish_limits from public, anon, authenticated, service_role;

create or replace function public.consume_prompt_publish_limit(p_ip_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  accepted boolean := false;
begin
  insert into public.prompt_publish_limits (ip_hash, window_started_at, request_count)
  values (p_ip_hash, now(), 1)
  on conflict (ip_hash) do update
    set window_started_at = case
          when public.prompt_publish_limits.window_started_at < now() - interval '24 hours' then now()
          else public.prompt_publish_limits.window_started_at
        end,
        request_count = case
          when public.prompt_publish_limits.window_started_at < now() - interval '24 hours' then 1
          else public.prompt_publish_limits.request_count + 1
        end
    where public.prompt_publish_limits.window_started_at < now() - interval '24 hours'
       or public.prompt_publish_limits.request_count < 5
  returning true into accepted;

  return coalesce(accepted, false);
end;
$$;

revoke all on function public.consume_prompt_publish_limit(text) from public, anon, authenticated;
grant execute on function public.consume_prompt_publish_limit(text) to service_role;
