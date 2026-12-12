-- Google Calendar bookings become leads (see supabase/functions/calendar-booking).
-- One lead per calendar event: the event id is kept in form_data.calendar_event_id and must be unique.

create unique index if not exists leads_calendar_event_id_key
  on public.leads ((form_data->>'calendar_event_id'))
  where form_data ? 'calendar_event_id';
