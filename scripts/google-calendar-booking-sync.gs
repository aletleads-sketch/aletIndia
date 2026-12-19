/**
 * Google Calendar booking -> ALET lead.
 *
 * Lives as an Apps Script project ("ALET booking sync") in the Google account that owns the
 * "Book a call" appointment page (aletdev2). Whenever that calendar changes, it sends each new or
 * cancelled booking to the Supabase function `calendar-booking`, which saves it as a lead
 * (admin -> Leads) and so fires the normal lead email to sales@.
 *
 * Auth: every request carries this account's Google access token; the function only accepts the
 * booking account's email, so there is no secret to keep here.
 *
 * Setup: Services -> add "Google Calendar API" (identifier Calendar), paste this file, set the
 * manifest scopes (see appsscript.json note below), run setup() once and allow access.
 *
 * appsscript.json oauthScopes:
 *   https://www.googleapis.com/auth/calendar.readonly
 *   https://www.googleapis.com/auth/script.external_request
 *   https://www.googleapis.com/auth/script.scriptapp
 *   https://www.googleapis.com/auth/userinfo.email
 */

const FUNCTION_URL = 'https://hzzlddyxpukwcabrmdyg.supabase.co/functions/v1/calendar-booking';
const BOOKING_TITLE = 'Free 30-minute call with Alet India Softwares';
const CALENDAR_ID = 'primary';

/** Run once by hand: creates the triggers and syncs the last 2 days of bookings. */
function setup() {
  ScriptApp.getProjectTriggers().forEach((trigger) => ScriptApp.deleteTrigger(trigger));
  ScriptApp.newTrigger('syncBookings').forUserCalendar(Session.getEffectiveUser().getEmail()).onEventUpdated().create();
  ScriptApp.newTrigger('syncBookings').timeBased().everyMinutes(15).create(); // backup if a calendar trigger is missed
  PropertiesService.getScriptProperties().setProperty('LAST_SYNC', new Date(Date.now() - 2 * 86400000).toISOString());
  syncBookings();
}

/** Sends every booking event changed since the last successful run. */
function syncBookings() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    const props = PropertiesService.getScriptProperties();
    const last = props.getProperty('LAST_SYNC') || new Date(Date.now() - 86400000).toISOString();
    const since = new Date(new Date(last).getTime() - 5 * 60000).toISOString(); // small overlap; the server dedupes
    const startedAt = new Date().toISOString();
    let pageToken;
    do {
      const page = Calendar.Events.list(CALENDAR_ID, { updatedMin: since, showDeleted: true, singleEvents: true, maxResults: 250, pageToken });
      (page.items || []).forEach((event) => {
        const booking = toBooking(event);
        if (booking) send(booking);
      });
      pageToken = page.nextPageToken;
    } while (pageToken);
    props.setProperty('LAST_SYNC', startedAt); // only after everything was sent, so a failure is retried next run
  } finally {
    lock.releaseLock();
  }
}

function toBooking(event) {
  const title = event.summary || '';
  // A deleted event may come back with only its id; the server ignores ids it never saved.
  if (event.status === 'cancelled' && !title) return { event_id: event.id, status: 'cancelled' };
  // Google marks events made by an appointment booking page with this shared property.
  const shared = (event.extendedProperties && event.extendedProperties.shared) || {};
  if (shared['goo.createdBySet'] !== 'default_cita' && title.indexOf(BOOKING_TITLE) !== 0) return null;

  // The description starts with "<b>Booked by</b>\nName\nemail\n[phone]\n<br>...".
  const bookedBy = ((event.description || '').split(/<br\s*\/?>/i)[0] || '').replace(/<[^>]+>/g, '');
  const lines = bookedBy.split('\n').map((line) => line.trim()).filter((line) => line && !/^booked by$/i.test(line));
  const emailLine = lines.find((line) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(line)) || '';
  const phoneLine = lines.find((line) => /^\+?[\d\s().-]{7,}$/.test(line)) || '';
  const guest = (event.attendees || []).find((person) => !person.self && !person.organizer && !person.resource);
  const nameFromTitle = (title.match(/\(([^)]+)\)\s*$/) || [])[1] || '';
  return {
    event_id: event.id,
    status: event.status === 'cancelled' || (guest && guest.responseStatus === 'declined') ? 'cancelled' : 'booked',
    name: lines[0] && lines[0] !== emailLine ? lines[0] : (guest && guest.displayName) || nameFromTitle,
    email: emailLine || (guest ? guest.email : ''),
    phone: phoneLine,
    start: event.start && (event.start.dateTime || event.start.date),
    end: event.end && (event.end.dateTime || event.end.date),
    meet_link: event.hangoutLink || '',
    title: title,
  };
}

function send(booking) {
  const response = UrlFetchApp.fetch(FUNCTION_URL, {
    method: 'post',
    contentType: 'application/json',
    // Not an x-google-* name: UrlFetchApp drops those headers.
    headers: { 'x-booking-access-token': ScriptApp.getOAuthToken() },
    payload: JSON.stringify(booking),
    muteHttpExceptions: true,
  });
  const code = response.getResponseCode();
  console.log(booking.status, booking.event_id, code, response.getContentText());
  if (code >= 500 || code === 403) throw new Error('calendar-booking failed: ' + code);
}
