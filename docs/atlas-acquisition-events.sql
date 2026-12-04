-- Applied in Supabase as eduverso_atlas_acquisition_events.
create table public.eduverso_atlas_acquisition_events (
 user_id uuid not null references auth.users(id) on delete cascade,
 event_name text not null check(event_name in ('atlas_email_confirmed','atlas_first_access')),
 observed_at timestamptz not null default now(),
 delivery_state text not null default 'recorded' check(delivery_state in ('recorded','not_configured','missing_client','http_accepted','failed')),
 primary key(user_id,event_name)
);
alter table public.eduverso_atlas_acquisition_events enable row level security;
revoke all on public.eduverso_atlas_acquisition_events from public, anon, authenticated;
grant select,insert,update on public.eduverso_atlas_acquisition_events to service_role;
comment on table public.eduverso_atlas_acquisition_events is 'Consent-gated Atlas acquisition events, one per confirmed account and event. Server only; no advertising identifiers or emails stored.';
