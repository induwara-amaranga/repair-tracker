-- HomeCare initial schema (MVP guide sections 6, 7, 10.3-10.6, 10.9.3)

create extension if not exists postgis with schema extensions;
create extension if not exists pg_trgm with schema extensions;

-- =====================================================================
-- Users
-- =====================================================================
create table public.profiles (
  id              uuid primary key references auth.users on delete cascade,
  full_name       text,
  phone           text,
  district        text,
  role            text not null default 'user' check (role in ('user','supplier','admin')),
  email_reminders boolean not null default true,
  created_at      timestamptz not null default now()
);

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- =====================================================================
-- Homes
-- =====================================================================
create table public.homes (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  district   text,
  city       text,
  created_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.home_members (
  home_id uuid references public.homes on delete cascade,
  user_id uuid references public.profiles on delete cascade,
  role    text not null default 'member' check (role in ('owner','member')),
  primary key (home_id, user_id)
);
create index on public.home_members (user_id);

create table public.rooms (
  id      uuid primary key default gen_random_uuid(),
  home_id uuid not null references public.homes on delete cascade,
  name    text not null
);

-- =====================================================================
-- Catalogue (shared)
-- =====================================================================
create table public.appliance_models (
  id           uuid primary key default gen_random_uuid(),
  brand        text not null,
  model_number text not null,
  model_norm   text generated always as (upper(regexp_replace(model_number, '[^A-Za-z0-9]', '', 'g'))) stored,
  category     text not null,
  manual_url   text,
  status       text not null default 'pending' check (status in ('pending','approved','rejected')),
  submitted_by uuid references public.profiles(id),
  unique (brand, model_norm)
);
create index on public.appliance_models using gin (model_norm extensions.gin_trgm_ops);

create table public.component_categories (
  id               text primary key,
  name             text not null,
  spec_schema      jsonb not null,
  verify_checklist text[] not null,
  safety_level     text not null check (safety_level in ('diy','caution','technician'))
);

create table public.components (
  id               uuid primary key default gen_random_uuid(),
  category_id      text not null references public.component_categories,
  name             text not null,
  manufacturer     text,
  part_number      text,
  part_number_norm text generated always as (upper(regexp_replace(coalesce(part_number,''), '[^A-Za-z0-9]', '', 'g'))) stored,
  specs            jsonb not null default '{}',
  is_generic       boolean not null default false,
  status           text not null default 'pending' check (status in ('pending','approved','rejected')),
  submitted_by     uuid references public.profiles(id)
);
create index on public.components using gin (specs);
create index on public.components using gin (part_number_norm extensions.gin_trgm_ops);

create table public.model_components (
  appliance_model_id uuid references public.appliance_models on delete cascade,
  component_id       uuid references public.components on delete cascade,
  position_note      text,
  primary key (appliance_model_id, component_id)
);

create table public.part_compatibility (
  id            uuid primary key default gen_random_uuid(),
  component_id  uuid not null references public.components on delete cascade,
  substitute_id uuid not null references public.components on delete cascade,
  match_type    text not null check (match_type in
                  ('exact','oem_superseded','verified_compatible','spec_match_unverified')),
  evidence_url  text,
  evidence_note text,
  status        text not null default 'pending' check (status in ('pending','approved','rejected')),
  submitted_by  uuid references public.profiles(id),
  verified_by   uuid references public.profiles(id),
  verified_at   timestamptz,
  unique (component_id, substitute_id)
);

-- =====================================================================
-- User appliances
-- =====================================================================
create table public.appliances (
  id                 uuid primary key default gen_random_uuid(),
  home_id            uuid not null references public.homes on delete cascade,
  room_id            uuid references public.rooms on delete set null,
  appliance_model_id uuid references public.appliance_models,
  category           text not null,
  brand              text,
  model_number       text,
  serial_number      text,
  nickname           text,
  purchase_date      date,
  purchase_price_lkr numeric(12,2),
  warranty_until     date,
  notes              text,
  archived           boolean not null default false,
  created_at         timestamptz not null default now()
);
create index on public.appliances (home_id);

-- =====================================================================
-- Maintenance
-- =====================================================================
create table public.maintenance_templates (
  id            uuid primary key default gen_random_uuid(),
  category      text not null,
  title         text not null,
  interval_days int  not null,
  instructions  text
);

create table public.maintenance_tasks (
  id               uuid primary key default gen_random_uuid(),
  home_id          uuid not null references public.homes on delete cascade,
  appliance_id     uuid references public.appliances on delete cascade,
  title            text not null,
  interval_days    int  not null check (interval_days > 0),
  next_due_on      date not null,
  assigned_to      uuid references public.profiles(id),
  active           boolean not null default true,
  last_reminded_on date
);
create index on public.maintenance_tasks (next_due_on) where active;
create index on public.maintenance_tasks (home_id);

create table public.maintenance_logs (
  id       uuid primary key default gen_random_uuid(),
  task_id  uuid not null references public.maintenance_tasks on delete cascade,
  home_id  uuid not null references public.homes on delete cascade,
  done_on  date not null default current_date,
  done_by  uuid references public.profiles(id),
  cost_lkr numeric(12,2) default 0,
  notes    text
);
create index on public.maintenance_logs (home_id);

create function public.roll_next_due() returns trigger
language plpgsql set search_path = public as $$
begin
  update public.maintenance_tasks
     set next_due_on = new.done_on + interval_days
   where id = new.task_id;
  return new;
end $$;
create trigger after_log_insert after insert on public.maintenance_logs
  for each row execute function public.roll_next_due();

-- =====================================================================
-- Repairs
-- =====================================================================
create table public.repairs (
  id               uuid primary key default gen_random_uuid(),
  home_id          uuid not null references public.homes on delete cascade,
  appliance_id     uuid not null references public.appliances on delete cascade,
  problem          text not null,
  component_id     uuid references public.components,
  part_description text,
  repaired_by      text check (repaired_by in ('self','technician','service_center','other')),
  technician_name  text,
  supplier_id      uuid,
  parts_cost_lkr   numeric(12,2) default 0,
  labour_cost_lkr  numeric(12,2) default 0,
  repaired_on      date not null default current_date,
  warranty_until   date,
  outcome          text check (outcome in ('fixed','partially_fixed','not_fixed')),
  notes            text
);
create index on public.repairs (home_id);

-- =====================================================================
-- Suppliers
-- =====================================================================
create table public.suppliers (
  id            uuid primary key default gen_random_uuid(),
  owner_id      uuid references public.profiles(id),
  name          text not null,
  types         text[] not null,
  phone         text,
  whatsapp      text,
  address       text,
  district      text,
  location      extensions.geography(point, 4326) not null,
  opening_hours text,
  verified      boolean not null default false,
  created_at    timestamptz not null default now()
);
create index on public.suppliers using gist (location);
alter table public.repairs add constraint repairs_supplier_fk
  foreign key (supplier_id) references public.suppliers on delete set null;

create table public.supplier_listings (
  id           uuid primary key default gen_random_uuid(),
  supplier_id  uuid not null references public.suppliers on delete cascade,
  component_id uuid references public.components,
  free_text    text,
  price_lkr    numeric(12,2),
  stock_status text not null check (stock_status in ('in_stock','low_stock','call_to_confirm','out_of_stock')),
  updated_at   timestamptz not null default now(),
  check (component_id is not null or free_text is not null)
);
create index on public.supplier_listings (component_id);

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = public as $$
begin new.updated_at := now(); return new; end $$;
create trigger supplier_listings_touch before update on public.supplier_listings
  for each row execute function public.touch_updated_at();

-- =====================================================================
-- Part requests
-- =====================================================================
create table public.part_requests (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles(id),
  component_id uuid references public.components,
  description  text not null,
  photo_path   text,
  district     text not null,
  status       text not null default 'open' check (status in ('open','found','closed')),
  created_at   timestamptz not null default now()
);

create table public.part_request_responses (
  id          uuid primary key default gen_random_uuid(),
  request_id  uuid not null references public.part_requests on delete cascade,
  supplier_id uuid not null references public.suppliers on delete cascade,
  price_lkr   numeric(12,2),
  message     text,
  created_at  timestamptz not null default now()
);

-- =====================================================================
-- Attachments
-- =====================================================================
create table public.attachments (
  id           uuid primary key default gen_random_uuid(),
  home_id      uuid not null references public.homes on delete cascade,
  entity_type  text not null check (entity_type in ('appliance','repair','maintenance_log')),
  entity_id    uuid not null,
  storage_path text not null,
  kind         text check (kind in ('photo','label','receipt','manual','warranty')),
  created_at   timestamptz not null default now()
);

-- =====================================================================
-- AI (10.9.3)
-- =====================================================================
create table public.ai_schedule_cache (
  key        text primary key,
  category   text not null,
  tasks      jsonb not null,
  note       text,
  model      text not null,
  reviewed   boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.ai_conversations (
  id           uuid primary key default gen_random_uuid(),
  home_id      uuid not null references public.homes on delete cascade,
  appliance_id uuid not null references public.appliances on delete cascade,
  user_id      uuid not null references public.profiles(id),
  title        text,
  created_at   timestamptz not null default now()
);

create table public.ai_messages (
  id              bigserial primary key,
  conversation_id uuid not null references public.ai_conversations on delete cascade,
  role            text not null check (role in ('user','assistant')),
  content         jsonb not null,
  feedback        smallint check (feedback in (-1, 1)),
  created_at      timestamptz not null default now()
);

create table public.ai_usage (
  id                 bigserial primary key,
  user_id            uuid not null references public.profiles(id) on delete cascade,
  feature            text not null check (feature in ('schedule','troubleshoot')),
  input_tokens       int not null default 0,
  output_tokens      int not null default 0,
  cache_read_tokens  int not null default 0,
  cache_write_tokens int not null default 0,
  cost_usd           numeric(10,6) not null default 0,
  created_at         timestamptz not null default now()
);
create index on public.ai_usage (user_id, feature, created_at);

-- =====================================================================
-- Helper functions
-- =====================================================================
create function public.is_home_member(h uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.home_members where home_id = h and user_id = auth.uid());
$$;

create function public.is_home_owner(h uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.home_members where home_id = h and user_id = auth.uid() and role = 'owner');
$$;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- Create a home and make the caller its owner in one step
create function public.create_home(p_name text, p_city text default null, p_district text default null)
returns uuid
language plpgsql security definer set search_path = public as $$
declare h uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into public.homes (name, city, district, created_by)
    values (p_name, p_city, p_district, auth.uid()) returning id into h;
  insert into public.home_members (home_id, user_id, role) values (h, auth.uid(), 'owner');
  return h;
end $$;
revoke execute on function public.create_home(text, text, text) from public, anon;
grant execute on function public.create_home(text, text, text) to authenticated;

create function public.ai_cost_today() returns numeric
language sql stable security definer set search_path = public as $$
  select coalesce(sum(cost_usd), 0) from public.ai_usage where created_at >= date_trunc('day', now());
$$;
revoke execute on function public.ai_cost_today() from public, anon, authenticated;

-- Search (10.3, 10.4, 10.6)
create function public.search_models(q text) returns setof public.appliance_models
language sql stable set search_path = public, extensions as $$
  select * from public.appliance_models
  where status = 'approved'
    and (model_norm like '%' || upper(regexp_replace(q,'[^A-Za-z0-9]','','g')) || '%'
         or similarity(model_norm, upper(regexp_replace(q,'[^A-Za-z0-9]','','g'))) > 0.4)
  order by similarity(model_norm, upper(regexp_replace(q,'[^A-Za-z0-9]','','g'))) desc
  limit 20;
$$;

create function public.search_components(q text) returns setof public.components
language sql stable set search_path = public, extensions as $$
  select * from public.components
  where status = 'approved'
    and (name ilike '%' || q || '%'
         or (part_number_norm <> '' and (
              part_number_norm like '%' || upper(regexp_replace(q,'[^A-Za-z0-9]','','g')) || '%'
              or similarity(part_number_norm, upper(regexp_replace(q,'[^A-Za-z0-9]','','g'))) > 0.4)))
  order by similarity(part_number_norm, upper(regexp_replace(q,'[^A-Za-z0-9]','','g'))) desc, name
  limit 20;
$$;

create function public.search_capacitors(uf numeric, vac numeric) returns setof public.components
language sql stable set search_path = public as $$
  select * from public.components
  where category_id = 'run_capacitor' and status = 'approved'
    and (specs->>'capacitance_uf')::numeric = uf
    and (specs->>'voltage_vac')::numeric >= vac
  order by (specs->>'voltage_vac')::numeric;
$$;

create function public.nearby_listings(p_component uuid, p_lat float8, p_lng float8, p_radius_km float8 default 15)
returns table (
  supplier_id uuid, name text, phone text, whatsapp text, verified boolean,
  price_lkr numeric, stock_status text, updated_at timestamptz, distance_km float8,
  is_substitute boolean
) language sql stable set search_path = public, extensions as $$
  with wanted as (
    select p_component as id, false as is_substitute
    union
    select substitute_id, true from public.part_compatibility
    where component_id = p_component and status = 'approved'
  )
  select s.id, s.name, s.phone, s.whatsapp, s.verified,
         l.price_lkr,
         case when l.updated_at < now() - interval '30 days' then 'call_to_confirm' else l.stock_status end,
         l.updated_at,
         st_distance(s.location, st_makepoint(p_lng, p_lat)::geography) / 1000,
         w.is_substitute
  from wanted w
  join public.supplier_listings l on l.component_id = w.id
  join public.suppliers s on s.id = l.supplier_id
  where l.stock_status <> 'out_of_stock'
    and st_dwithin(s.location, st_makepoint(p_lng, p_lat)::geography, p_radius_km * 1000)
  order by w.is_substitute, 9;
$$;

-- Suppliers with plain lat/lng for the front end map
create view public.suppliers_view with (security_invoker = true) as
  select s.*, extensions.st_y(s.location::extensions.geometry) as lat,
              extensions.st_x(s.location::extensions.geometry) as lng
  from public.suppliers s;

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table public.profiles enable row level security;
create policy "own profile read"   on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "own profile update" on public.profiles for update using (id = auth.uid());
-- Users may not change their own role
revoke update on public.profiles from authenticated;
grant update (full_name, phone, district, email_reminders) on public.profiles to authenticated;
create policy "admin update profiles" on public.profiles for update using (public.is_admin());

alter table public.homes enable row level security;
create policy "members read homes"  on public.homes for select using (public.is_home_member(id));
create policy "owners update homes" on public.homes for update using (public.is_home_owner(id));
create policy "owners delete homes" on public.homes for delete using (public.is_home_owner(id));

alter table public.home_members enable row level security;
create policy "members read members" on public.home_members for select using (public.is_home_member(home_id));
create policy "owners add members"   on public.home_members for insert with check (public.is_home_owner(home_id));
create policy "owners remove members" on public.home_members for delete
  using (public.is_home_owner(home_id) or user_id = auth.uid());

-- Private home data: same four policies on each table
do $$
declare t text;
begin
  foreach t in array array['rooms','appliances','maintenance_tasks','maintenance_logs','repairs','attachments'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "members read"   on public.%I for select using (public.is_home_member(home_id))', t);
    execute format('create policy "members insert" on public.%I for insert with check (public.is_home_member(home_id))', t);
    execute format('create policy "members update" on public.%I for update using (public.is_home_member(home_id)) with check (public.is_home_member(home_id))', t);
    execute format('create policy "members delete" on public.%I for delete using (public.is_home_member(home_id))', t);
  end loop;
end $$;

-- Shared catalogue with moderation
do $$
declare t text;
begin
  foreach t in array array['appliance_models','components','part_compatibility'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "read approved" on public.%I for select using (status = ''approved'' or submitted_by = auth.uid() or public.is_admin())', t);
    execute format('create policy "submit" on public.%I for insert with check (auth.uid() is not null and status = ''pending'' and submitted_by = auth.uid())', t);
    execute format('create policy "admin insert" on public.%I for insert with check (public.is_admin())', t);
    execute format('create policy "admin update" on public.%I for update using (public.is_admin())', t);
    execute format('create policy "admin delete" on public.%I for delete using (public.is_admin())', t);
  end loop;
end $$;

-- Read-only reference tables (admins edit)
do $$
declare t text;
begin
  foreach t in array array['component_categories','model_components','maintenance_templates'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "public read" on public.%I for select using (true)', t);
    execute format('create policy "admin write" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

alter table public.suppliers enable row level security;
create policy "public read" on public.suppliers for select using (true);
create policy "owner create" on public.suppliers for insert
  with check ((owner_id = auth.uid() and verified = false) or public.is_admin());
create policy "owner edit" on public.suppliers for update
  using (owner_id = auth.uid() or public.is_admin());
create policy "admin delete" on public.suppliers for delete using (public.is_admin());
-- Only admins set "verified"
revoke update on public.suppliers from authenticated;
grant update (name, types, phone, whatsapp, address, district, location, opening_hours) on public.suppliers to authenticated;

alter table public.supplier_listings enable row level security;
create policy "public read" on public.supplier_listings for select using (true);
create policy "owner write" on public.supplier_listings for all
  using (exists (select 1 from public.suppliers s where s.id = supplier_id and (s.owner_id = auth.uid() or public.is_admin())))
  with check (exists (select 1 from public.suppliers s where s.id = supplier_id and (s.owner_id = auth.uid() or public.is_admin())));

alter table public.part_requests enable row level security;
create policy "own or supplier read" on public.part_requests for select using (
  user_id = auth.uid() or public.is_admin()
  or (status = 'open' and exists (select 1 from public.suppliers s where s.owner_id = auth.uid())));
create policy "own create" on public.part_requests for insert with check (user_id = auth.uid() and status = 'open');
create policy "own update" on public.part_requests for update using (user_id = auth.uid());
create policy "own delete" on public.part_requests for delete using (user_id = auth.uid());

alter table public.part_request_responses enable row level security;
create policy "requester or supplier read" on public.part_request_responses for select using (
  exists (select 1 from public.part_requests r where r.id = request_id and r.user_id = auth.uid())
  or exists (select 1 from public.suppliers s where s.id = supplier_id and s.owner_id = auth.uid())
  or public.is_admin());
create policy "supplier respond" on public.part_request_responses for insert with check (
  exists (select 1 from public.suppliers s where s.id = supplier_id and s.owner_id = auth.uid())
  and exists (select 1 from public.part_requests r where r.id = request_id and r.status = 'open'));

alter table public.ai_schedule_cache enable row level security;   -- service role only
alter table public.ai_usage enable row level security;
create policy "own usage read" on public.ai_usage for select using (user_id = auth.uid());

alter table public.ai_conversations enable row level security;
create policy "members read"   on public.ai_conversations for select using (public.is_home_member(home_id));
create policy "members create" on public.ai_conversations for insert
  with check (public.is_home_member(home_id) and user_id = auth.uid());

alter table public.ai_messages enable row level security;
create policy "members read" on public.ai_messages for select using (exists (
  select 1 from public.ai_conversations c where c.id = conversation_id and public.is_home_member(c.home_id)));
create policy "members insert" on public.ai_messages for insert with check (exists (
  select 1 from public.ai_conversations c where c.id = conversation_id and public.is_home_member(c.home_id)));
create policy "members feedback" on public.ai_messages for update using (exists (
  select 1 from public.ai_conversations c where c.id = conversation_id and public.is_home_member(c.home_id)));
revoke update on public.ai_messages from authenticated;
grant update (feedback) on public.ai_messages to authenticated;

-- =====================================================================
-- Storage: private buckets, files under {home_id}/{entity_id}/{file}
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit)
values ('appliance-photos', 'appliance-photos', false, 5242880),
       ('receipts', 'receipts', false, 5242880)
on conflict (id) do nothing;

create function public.storage_home_id(name text) returns uuid
language plpgsql immutable as $$
begin
  return ((storage.foldername(name))[1])::uuid;
exception when others then
  return null;
end $$;

create policy "home members read files" on storage.objects for select to authenticated
  using (bucket_id in ('appliance-photos','receipts') and public.is_home_member(public.storage_home_id(name)));
create policy "home members upload files" on storage.objects for insert to authenticated
  with check (bucket_id in ('appliance-photos','receipts') and public.is_home_member(public.storage_home_id(name)));
create policy "home members delete files" on storage.objects for delete to authenticated
  using (bucket_id in ('appliance-photos','receipts') and public.is_home_member(public.storage_home_id(name)));
