-- AI tutor quota: 60 minutes per household per Asia/Jerusalem month.
-- Server-only ledger (RLS on, no policies): tutor_sessions rows are client-written
-- and can't be trusted for billing. A null used_seconds counts as a full call, so
-- the agents' max_duration_seconds must stay at 600.
create table public.tutor_usage (
  conversation_id text primary key,
  household_id uuid not null references public.households(id) on delete cascade,
  child_id uuid references public.child_profiles(id) on delete set null,
  used_seconds int check (used_seconds >= 0),
  created_at timestamptz not null default now()
);
create index idx_tutor_usage_household on public.tutor_usage (household_id, created_at);
alter table public.tutor_usage enable row level security;

create function public.reserve_tutor_call(_household uuid, _child uuid, _conversation text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  month_start timestamptz :=
    date_trunc('month', now() at time zone 'Asia/Jerusalem') at time zone 'Asia/Jerusalem';
  taken int;
begin
  perform pg_advisory_xact_lock(hashtext('tutor:' || _household::text));
  select coalesce(sum(coalesce(used_seconds, 600)), 0) into taken
    from public.tutor_usage
   where household_id = _household and created_at >= month_start;
  if taken + 600 > 3600 then return false; end if;
  insert into public.tutor_usage (conversation_id, household_id, child_id)
  values (_conversation, _household, _child);
  return true;
end $$;

revoke execute on function public.reserve_tutor_call(uuid, uuid, text) from public, anon, authenticated;
grant execute on function public.reserve_tutor_call(uuid, uuid, text) to service_role;
