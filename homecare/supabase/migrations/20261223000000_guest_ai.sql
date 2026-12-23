-- AI features without an account: usage of visitors who are not signed in.
-- guest_key is a keyed hash of the network address and the date, so it can't be linked across days.
create table public.ai_guest_usage (
  id         bigserial primary key,
  guest_key  text not null,
  feature    text not null check (feature in ('schedule','troubleshoot')),
  cost_usd   numeric(10,6) not null default 0,
  created_at timestamptz not null default now()
);
create index on public.ai_guest_usage (created_at);
create index on public.ai_guest_usage (guest_key, feature, created_at);
alter table public.ai_guest_usage enable row level security; -- service role only
revoke all on public.ai_guest_usage from anon, authenticated;
grant all on public.ai_guest_usage to service_role;
grant usage on sequence public.ai_guest_usage_id_seq to service_role;

-- The whole-app budget now counts guests too
create or replace function public.ai_cost_today() returns numeric
language sql stable security definer set search_path = public as $$
  select coalesce((select sum(cost_usd) from public.ai_usage where created_at >= date_trunc('day', now())), 0)
       + coalesce((select sum(cost_usd) from public.ai_guest_usage where created_at >= date_trunc('day', now())), 0);
$$;
revoke execute on function public.ai_cost_today() from public, anon, authenticated;
grant execute on function public.ai_cost_today() to service_role;

-- Check the limits and reserve a request in one step, so parallel requests can't slip past them.
-- Returns the usage row id, -1 (this visitor's daily limit) or -2 (budget used up).
create function public.start_guest_ai(
  p_key text, p_feature text, p_limit int, p_guest_budget numeric, p_total_budget numeric, p_reserve numeric
) returns bigint
language plpgsql security definer set search_path = public as $$
declare
  today timestamptz := date_trunc('day', now());
  new_id bigint;
begin
  perform pg_advisory_xact_lock(hashtext('start_guest_ai'));
  if public.ai_cost_today() + p_reserve > p_total_budget
     or (select coalesce(sum(cost_usd), 0) from ai_guest_usage where created_at >= today) + p_reserve > p_guest_budget then
    return -2;
  end if;
  if (select count(*) from ai_guest_usage where guest_key = p_key and feature = p_feature and created_at >= today) >= p_limit then
    return -1;
  end if;
  insert into ai_guest_usage (guest_key, feature, cost_usd) values (p_key, p_feature, p_reserve) returning id into new_id;
  return new_id;
end;
$$;
revoke execute on function public.start_guest_ai(text, text, int, numeric, numeric, numeric) from public, anon, authenticated;
grant execute on function public.start_guest_ai(text, text, int, numeric, numeric, numeric) to service_role;
