// Turns a Google Calendar booking (the "Book a call" appointment page) into a lead.
//
// Called by the Apps Script in scripts/google-calendar-booking-sync.gs, which runs in the Google account that owns
// the booking page. That script sends its own Google access token in the `x-booking-access-token` header; this function
// checks the token with Google and only accepts it for BOOKING_SYNC_EMAIL, so no shared secret is needed.
// Each booking becomes one lead (deduplicated by the calendar event id). Inserting the lead fires the normal
// lead alert email. A cancelled booking is marked on the lead it created.
// Deploy with "Verify JWT" off. Optional secret: BOOKING_SYNC_EMAIL (default aletdev2@gmail.com).

type Booking = {
  event_id?: unknown
  status?: unknown
  name?: unknown
  email?: unknown
  phone?: unknown
  start?: unknown
  end?: unknown
  meet_link?: unknown
  title?: unknown
  notes?: unknown
}

const SUPABASE_URL = Deno.env.get('SUPABASE_URL') ?? ''
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
const ALLOWED_EMAIL = (Deno.env.get('BOOKING_SYNC_EMAIL') ?? 'aletdev2@gmail.com').trim().toLowerCase()

const rest = (path: string, init: RequestInit = {}) =>
  fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, 'Content-Type': 'application/json', ...init.headers },
  })

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

/** Asks Google whose access token this is; only the booking account is allowed. The token is never stored or logged. */
async function callerIsAllowed(accessToken: string) {
  if (!accessToken) return false
  const response = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!response.ok) {
    console.warn('calendar-booking: Google userinfo refused the token', response.status)
    return false
  }
  const info = (await response.json()) as { email?: string; email_verified?: string | boolean }
  const verified = info.email_verified === true || info.email_verified === 'true'
  if (!verified || (info.email ?? '').toLowerCase() !== ALLOWED_EMAIL) {
    console.warn('calendar-booking: token is not for the booking account')
    return false
  }
  return true
}

function istLabel(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true,
  }).format(date) + ' IST'
}

async function findLead(eventId: string) {
  const response = await rest(`leads?select=id,project_details,form_data&form_data->>calendar_event_id=eq.${encodeURIComponent(eventId)}&limit=1`)
  if (!response.ok) throw new Error(`lookup failed ${response.status}`)
  const rows = (await response.json()) as { id: string; project_details: string | null; form_data: Record<string, unknown> }[]
  return rows[0] ?? null
}

Deno.serve(async (request) => {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })
  if (!(await callerIsAllowed(request.headers.get('x-booking-access-token') ?? ''))) {
    return Response.json({ error: 'forbidden' }, { status: 403 })
  }

  const booking = (await request.json().catch(() => null)) as Booking | null
  const eventId = text(booking?.event_id, 300)
  const status = booking?.status === 'cancelled' ? 'cancelled' : 'booked'
  if (!eventId) return Response.json({ error: 'event_id missing' }, { status: 400 })

  try {
    const existing = await findLead(eventId)

    if (status === 'cancelled') {
      if (!existing || existing.form_data?.booking_status === 'cancelled') return Response.json({ skipped: true })
      const note = `\n\nBOOKING CANCELLED on Google Calendar (${istLabel(new Date().toISOString())}).`
      const response = await rest(`leads?id=eq.${existing.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          project_details: `${existing.project_details ?? ''}${note}`.trim(),
          form_data: { ...existing.form_data, booking_status: 'cancelled' },
          last_activity_at: new Date().toISOString(),
        }),
      })
      if (!response.ok) throw new Error(`cancel update failed ${response.status}`)
      return Response.json({ cancelled: existing.id })
    }

    if (existing) return Response.json({ skipped: true, lead: existing.id })

    const email = text(booking?.email, 200).toLowerCase()
    const name = text(booking?.name, 150) || email || 'Google booking'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: 'email missing' }, { status: 400 })

    const start = text(booking?.start, 40)
    const end = text(booking?.end, 40)
    const when = istLabel(start)
    const meetLink = text(booking?.meet_link, 300)
    const notes = text(booking?.notes, 2000)
    const details = [
      'BOOKED CALL: picked a slot on the Google booking page. The calendar invite and Meet link are already sent to them.',
      when ? `Call time: ${when}${end ? ` to ${istLabel(end).replace(/^.*, /, '')}` : ''}` : '',
      meetLink ? `Google Meet: ${meetLink}` : '',
      notes ? `\nTheir note: ${notes}` : '',
    ].filter(Boolean).join('\n')

    const response = await rest('leads', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify({
        full_name: name,
        business_email: email,
        phone_number: text(booking?.phone, 40) || null,
        expected_start: when ? `Call booked: ${when}` : 'Call booked',
        project_details: details,
        source: 'google_calendar_booking',
        landing_page: '/book-a-call',
        form_data: {
          form_version: 'google_calendar_booking_v1',
          calendar_event_id: eventId,
          booking_status: 'booked',
          call_start: start || null,
          call_end: end || null,
          meet_link: meetLink || null,
          calendar_title: text(booking?.title, 300) || null,
        },
      }),
    })
    if (response.status === 409) return Response.json({ skipped: true })
    if (!response.ok) throw new Error(`insert failed ${response.status} ${await response.text()}`)
    const [lead] = (await response.json()) as { id: string }[]
    return Response.json({ created: lead?.id })
  } catch (error) {
    console.error('calendar-booking:', error)
    return Response.json({ error: 'failed' }, { status: 500 })
  }
})
