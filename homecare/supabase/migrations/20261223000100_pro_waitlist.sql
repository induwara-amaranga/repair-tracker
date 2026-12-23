-- People who asked to hear about a paid plan, usually after reaching the free AI limit.
create table public.pro_waitlist (
  id          bigserial primary key,
  email       text not null unique check (email = lower(email) and length(email) <= 254),
  user_id     uuid references public.profiles(id) on delete cascade, -- null when they joined without an account
  source      text not null check (source in ('schedule','troubleshoot','task_guide')),
  visitor_key text not null, -- keyed hash of address + date, only used to limit sign-ups
  created_at  timestamptz not null default now()
);
create index on public.pro_waitlist (visitor_key);
alter table public.pro_waitlist enable row level security; -- service role only
revoke all on public.pro_waitlist from anon, authenticated;
grant all on public.pro_waitlist to service_role;
grant usage on sequence public.pro_waitlist_id_seq to service_role;

-- False when this visitor already added p_limit addresses today. Joining twice is fine and changes nothing,
-- except linking the account if they have since signed in.
create function public.join_pro_waitlist(p_email text, p_user uuid, p_source text, p_key text, p_limit int)
returns boolean
language plpgsql security definer set search_path = public as $$
begin
  perform pg_advisory_xact_lock(hashtext('join_pro_waitlist'));
  if p_user is null and (select count(*) from pro_waitlist where visitor_key = p_key) >= p_limit then
    return false;
  end if;
  insert into pro_waitlist (email, user_id, source, visitor_key) values (lower(p_email), p_user, p_source, p_key)
  on conflict (email) do update set user_id = coalesce(pro_waitlist.user_id, excluded.user_id);
  return true;
end;
$$;
revoke execute on function public.join_pro_waitlist(text, uuid, text, text, int) from public, anon, authenticated;
grant execute on function public.join_pro_waitlist(text, uuid, text, text, int) to service_role;
