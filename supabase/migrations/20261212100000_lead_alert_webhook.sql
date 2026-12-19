-- Email the team when a new lead arrives.
-- Every insert on public.leads asks the lead-alert edge function to send the alert.
-- The function reads the lead itself and claims it through leads.alerted_at, so it never alerts twice
-- and the request needs no secret. The function URL is per project, kept in private.app_settings;
-- while it is not set the trigger does nothing.

alter table public.leads add column if not exists alerted_at timestamptz;

create extension if not exists pg_net;

create table if not exists private.app_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);
alter table private.app_settings enable row level security;

create or replace function private.notify_lead_alert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  alert_url text;
begin
  select value into alert_url from private.app_settings where key = 'lead_alert_url';
  if alert_url is not null and alert_url <> '' then
    perform net.http_post(
      url := alert_url,
      body := jsonb_build_object('record', jsonb_build_object('id', new.id)),
      headers := '{"Content-Type": "application/json"}'::jsonb,
      timeout_milliseconds := 5000
    );
  end if;
  return new;
exception when others then
  -- An alert problem must never stop a lead from being saved.
  raise warning 'lead alert not queued: %', sqlerrm;
  return new;
end;
$$;

drop trigger if exists leads_send_alert on public.leads;
create trigger leads_send_alert
  after insert on public.leads
  for each row execute function private.notify_lead_alert();

-- To switch alerts on for a project, after deploying lead-alert with "Verify JWT" off:
-- insert into private.app_settings (key, value)
-- values ('lead_alert_url', 'https://<project-ref>.supabase.co/functions/v1/lead-alert')
-- on conflict (key) do update set value = excluded.value, updated_at = now();
