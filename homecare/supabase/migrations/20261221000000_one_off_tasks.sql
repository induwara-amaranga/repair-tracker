-- One-off tasks (e.g. a technician visit): interval_days is null.
-- Marking a one-off task done closes it instead of rolling the due date forward.
alter table public.maintenance_tasks alter column interval_days drop not null;

create or replace function public.roll_next_due() returns trigger
language plpgsql set search_path = public as $$
begin
  update public.maintenance_tasks
     set next_due_on = case when interval_days is null then next_due_on else new.done_on + interval_days end,
         active      = interval_days is not null
   where id = new.task_id;
  return new;
end $$;
