-- Work in any country: each home has its own currency and time zone, shops have their own currency,
-- and part requests are matched by country and distance instead of by a fixed list of districts.
--
-- The *_lkr columns keep their names (renaming them would break the running app). They now hold plain
-- amounts in homes.currency (appliances, repairs, maintenance_logs) or suppliers.currency (listings, replies).

-- True when Postgres knows this time zone name. Used in a check, so a bad value can never stop the reminder job.
create function public.is_time_zone(tz text) returns boolean
language plpgsql immutable set search_path = public as $$
begin
  if tz is null or tz !~ '^[A-Za-z_]+(/[A-Za-z0-9_+-]+)*$' then return false; end if;
  perform timestamptz '2026-01-01 00:00+00' at time zone tz;
  return true;
exception when others then
  return false;
end $$;
grant execute on function public.is_time_zone(text) to authenticated, service_role;

-- Some currencies (Kuwaiti dinar and others) have three decimals
alter table public.appliances alter column purchase_price_lkr type numeric(13,3);
alter table public.maintenance_logs alter column cost_lkr type numeric(13,3);
alter table public.repairs alter column parts_cost_lkr type numeric(13,3), alter column labour_cost_lkr type numeric(13,3);
alter table public.supplier_listings alter column price_lkr type numeric(13,3);
alter table public.part_request_responses alter column price_lkr type numeric(13,3);

-- =====================================================================
-- Homes
-- =====================================================================
alter table public.homes
  add column country   text check (country ~ '^[A-Z]{2}$'),
  add column currency  text not null default 'USD' check (currency ~ '^[A-Z]{3}$'),
  add column time_zone text not null default 'UTC' check (public.is_time_zone(time_zone)),
  add column lat       numeric(4,2) check (lat between -90 and 90),    -- two decimals: about 1 km
  add column lng       numeric(5,2) check (lng between -180 and 180),
  add constraint homes_lat_lng check ((lat is null) = (lng is null));

-- Everything recorded so far was entered as rupees and shown in Sri Lanka time
update public.homes set country = 'LK', currency = 'LKR', time_zone = 'Asia/Colombo';
-- Keep sorting shops from the district the home already picked
update public.homes h set lat = d.lat, lng = d.lng
from (values
  ('Colombo', 6.93, 79.86), ('Gampaha', 7.09, 80.00), ('Kandy', 7.29, 80.63), ('Galle', 6.05, 80.22),
  ('Matara', 5.95, 80.56), ('Kurunegala', 7.49, 80.36), ('Jaffna', 9.66, 80.03), ('Kalutara', 6.59, 79.96),
  ('Ratnapura', 6.68, 80.40), ('Anuradhapura', 8.31, 80.40), ('Badulla', 6.99, 81.06), ('Matale', 7.47, 80.62),
  ('Nuwara Eliya', 6.95, 80.79), ('Kegalle', 7.25, 80.35), ('Trincomalee', 8.59, 81.22), ('Batticaloa', 7.71, 81.69)
) as d(name, lat, lng) where h.district = d.name;

-- Same function with three more optional arguments, so calls with the old three keep working
drop function public.create_home(text, text, text);
create function public.create_home(
  p_name text, p_city text default null, p_district text default null,
  p_country text default null, p_currency text default null, p_time_zone text default null)
returns uuid
language plpgsql security definer set search_path = public as $$
declare h uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into public.homes (name, city, district, country, currency, time_zone, created_by)
    values (p_name, p_city, p_district, p_country, coalesce(p_currency, 'USD'),
            case when public.is_time_zone(p_time_zone) then p_time_zone else 'UTC' end, auth.uid())
    returning id into h;
  insert into public.home_members (home_id, user_id, role) values (h, auth.uid(), 'owner');
  return h;
end $$;
revoke execute on function public.create_home(text, text, text, text, text, text) from public, anon;
grant execute on function public.create_home(text, text, text, text, text, text) to authenticated;

-- =====================================================================
-- Shops
-- =====================================================================
alter table public.suppliers
  add column country  text check (country ~ '^[A-Z]{2}$'),
  add column currency text not null default 'USD' check (currency ~ '^[A-Z]{3}$');
update public.suppliers set country = 'LK', currency = 'LKR';
grant update (country, currency) on public.suppliers to authenticated;

-- "s.*" was expanded when the view was made, so it has to be made again to show the new columns
drop view public.suppliers_view;
create view public.suppliers_view with (security_invoker = true) as
  select s.*, extensions.st_y(s.location::extensions.geometry) as lat,
              extensions.st_x(s.location::extensions.geometry) as lng
  from public.suppliers s;
grant select on public.suppliers_view to anon, authenticated, service_role;

-- =====================================================================
-- Part requests ("district" now holds a free-text area)
-- =====================================================================
alter table public.part_requests
  add column country text check (country ~ '^[A-Z]{2}$'),
  add column lat     numeric(3,1) check (lat between -90 and 90),      -- one decimal: about 11 km, because
  add column lng     numeric(4,1) check (lng between -180 and 180),    -- any shop owner can read open requests
  add constraint part_requests_lat_lng check ((lat is null) = (lng is null));
update public.part_requests set country = 'LK';
create index on public.part_requests (country, created_at desc) where status = 'open';

-- =====================================================================
-- Reminders: called every hour, returns the tasks of homes where it is morning (8:00 to 10:59)
-- =====================================================================
-- Marks the tasks as reminded in the same step, so a job that is started twice can't send two emails.
create function public.claim_due_reminders(p_now timestamptz default now(), p_limit int default 500)
returns table (task_id uuid, home_id uuid, title text, nickname text, next_due_on date, today date)
language sql security definer set search_path = public as $$
  with due as (
    select t.id, a.nickname, (p_now at time zone h.time_zone)::date as today
    from public.maintenance_tasks t
    join public.homes h on h.id = t.home_id
    left join public.appliances a on a.id = t.appliance_id
    where t.active and not coalesce(a.archived, false)
      and extract(hour from p_now at time zone h.time_zone) between 8 and 10
      and t.next_due_on <= (p_now at time zone h.time_zone)::date + 3
      and (t.last_reminded_on is null or t.last_reminded_on < (p_now at time zone h.time_zone)::date)
    order by t.home_id, t.next_due_on
    limit p_limit
    for update of t skip locked
  )
  update public.maintenance_tasks t set last_reminded_on = due.today
  from due where t.id = due.id
  returning t.id, t.home_id, t.title, due.nickname, t.next_due_on, due.today;
$$;
revoke execute on function public.claim_due_reminders(timestamptz, int) from public, anon, authenticated;
grant execute on function public.claim_due_reminders(timestamptz, int) to service_role;
