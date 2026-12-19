-- Let a user account be deleted: clear or cascade every reference to profiles.

alter table public.homes alter column created_by drop not null;
alter table public.homes drop constraint homes_created_by_fkey,
  add constraint homes_created_by_fkey foreign key (created_by) references public.profiles(id) on delete set null;

alter table public.maintenance_tasks drop constraint maintenance_tasks_assigned_to_fkey,
  add constraint maintenance_tasks_assigned_to_fkey foreign key (assigned_to) references public.profiles(id) on delete set null;
alter table public.maintenance_logs drop constraint maintenance_logs_done_by_fkey,
  add constraint maintenance_logs_done_by_fkey foreign key (done_by) references public.profiles(id) on delete set null;

alter table public.appliance_models drop constraint appliance_models_submitted_by_fkey,
  add constraint appliance_models_submitted_by_fkey foreign key (submitted_by) references public.profiles(id) on delete set null;
alter table public.components drop constraint components_submitted_by_fkey,
  add constraint components_submitted_by_fkey foreign key (submitted_by) references public.profiles(id) on delete set null;
alter table public.part_compatibility drop constraint part_compatibility_submitted_by_fkey,
  add constraint part_compatibility_submitted_by_fkey foreign key (submitted_by) references public.profiles(id) on delete set null;
alter table public.part_compatibility drop constraint part_compatibility_verified_by_fkey,
  add constraint part_compatibility_verified_by_fkey foreign key (verified_by) references public.profiles(id) on delete set null;

alter table public.suppliers drop constraint suppliers_owner_id_fkey,
  add constraint suppliers_owner_id_fkey foreign key (owner_id) references public.profiles(id) on delete set null;

alter table public.part_requests drop constraint part_requests_user_id_fkey,
  add constraint part_requests_user_id_fkey foreign key (user_id) references public.profiles(id) on delete cascade;
alter table public.ai_conversations drop constraint ai_conversations_user_id_fkey,
  add constraint ai_conversations_user_id_fkey foreign key (user_id) references public.profiles(id) on delete cascade;

-- Remove a home once its last member is gone (it would otherwise be invisible to everyone)
create function public.drop_empty_home() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.home_members where home_id = old.home_id) then
    delete from public.homes where id = old.home_id;
  end if;
  return null;
end $$;
create trigger home_members_drop_empty after delete on public.home_members
  for each row execute function public.drop_empty_home();
