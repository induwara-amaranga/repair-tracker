-- New Supabase projects do not expose tables to the Data API by default.
-- Grant table privileges explicitly; RLS policies still decide which rows are visible.

-- ---------- service role (server code, cron, seeding) ----------
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;

-- ---------- anonymous visitors: public catalogue and directory ----------
grant select on
  public.appliance_models, public.component_categories, public.components,
  public.model_components, public.part_compatibility, public.maintenance_templates,
  public.suppliers, public.suppliers_view, public.supplier_listings
to anon;

-- ---------- signed-in users ----------
grant select, insert, update, delete on
  public.homes, public.home_members, public.rooms, public.appliances,
  public.maintenance_tasks, public.maintenance_logs, public.repairs, public.attachments,
  public.appliance_models, public.components, public.part_compatibility,
  public.component_categories, public.model_components, public.maintenance_templates,
  public.supplier_listings, public.part_requests, public.part_request_responses
to authenticated;
grant select on public.suppliers_view to authenticated;

-- Column-limited updates (no self-promotion to admin, no self-verification)
grant select on public.profiles to authenticated;
grant update (full_name, phone, district, email_reminders) on public.profiles to authenticated;

grant select, insert, delete on public.suppliers to authenticated;
grant update (name, types, phone, whatsapp, address, district, location, opening_hours) on public.suppliers to authenticated;

grant select, insert on public.ai_conversations to authenticated;
grant select, insert on public.ai_messages to authenticated;
grant update (feedback) on public.ai_messages to authenticated;
grant usage on sequence public.ai_messages_id_seq to authenticated;
grant select on public.ai_usage to authenticated;
-- ai_schedule_cache: service role only (no grants)

-- ---------- functions ----------
grant execute on function
  public.is_home_member(uuid), public.is_home_owner(uuid), public.is_admin(),
  public.storage_home_id(text)
to anon, authenticated;

grant execute on function
  public.search_models(text), public.search_components(text),
  public.search_capacitors(numeric, numeric),
  public.nearby_listings(uuid, float8, float8, float8)
to anon, authenticated;

grant execute on function public.create_home(text, text, text) to authenticated;
