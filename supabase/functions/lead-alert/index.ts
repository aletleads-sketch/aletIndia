// Emails the team when a new lead arrives.
//
// Called by a database trigger on `public.leads` INSERT (see migration add_lead_alert_webhook), not by browsers.
// The request body is only used for the lead id: the function reads the lead itself with the service role,
// only alerts for a lead created in the last 15 minutes, and claims it with `alerted_at`, so a forged or
// repeated call can never send a fake alert or the same alert twice. No shared secret is needed.
// Needs these function secrets:
//   RESEND_API_KEY   API key from resend.com (aletindia.com verified there)
//   LEAD_ALERT_FROM  e.g. "Alet India Leads <leads@aletindia.com>"
//   LEAD_ALERT_TO    comma-separated recipients, e.g. "sales@aletindia.com"
// Optional: ADMIN_URL (default https://aletindia.com/admin/leads)

type LeadRecord = {
  id: string
  full_name: string
  company_name: string | null
  business_email: string
  phone_country_code: string | null
  phone_number: string | null
  country: string | null
  service_name: string | null
  budget_range: string | null
  expected_start: string | null
  project_details: string | null
  source: string | null
  landing_page: string | null
  utm_source: string | null
  created_at: string
}

const escapeHtml = (value: unknown) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!)

const SUPABASE_URL = Deno.env.get('SUPABASE_URL') ?? ''
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
const LEAD_COLUMNS =
  'id,full_name,company_name,business_email,phone_country_code,phone_number,country,service_name,budget_range,expected_start,project_details,source,landing_page,utm_source,created_at'

/** Marks a fresh, not yet alerted lead as alerted and returns it; null if it is old, deleted, unknown or already alerted. */
async function claimLead(id: string): Promise<LeadRecord | null> {
  const since = new Date(Date.now() - 15 * 60_000).toISOString()
  const url = `${SUPABASE_URL}/rest/v1/leads?id=eq.${encodeURIComponent(id)}&alerted_at=is.null&deleted_at=is.null&created_at=gte.${encodeURIComponent(since)}&select=${LEAD_COLUMNS}`
  const response = await fetch(url, {
    method: 'PATCH',
    headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=representation' },
    body: JSON.stringify({ alerted_at: new Date().toISOString() }),
  })
  if (!response.ok) {
    console.error('lead-alert: claim failed', response.status, await response.text())
    return null
  }
  const rows = (await response.json()) as LeadRecord[]
  return rows[0] ?? null
}

async function releaseLead(id: string) {
  await fetch(`${SUPABASE_URL}/rest/v1/leads?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ alerted_at: null }),
  }).catch(() => undefined)
}

Deno.serve(async (request) => {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })

  const payload = await request.json().catch(() => null) as { record?: { id?: unknown } } | null
  const leadId = typeof payload?.record?.id === 'string' ? payload.record.id : ''
  if (!/^[0-9a-f-]{36}$/i.test(leadId)) return Response.json({ skipped: true })

  const apiKey = Deno.env.get('RESEND_API_KEY')
  const from = Deno.env.get('LEAD_ALERT_FROM')
  const to = (Deno.env.get('LEAD_ALERT_TO') ?? '').split(',').map((email) => email.trim()).filter(Boolean)
  if (!apiKey || !from || !to.length) {
    console.error('lead-alert: RESEND_API_KEY, LEAD_ALERT_FROM or LEAD_ALERT_TO is not set')
    return Response.json({ error: 'not configured' }, { status: 500 })
  }

  const lead = await claimLead(leadId)
  if (!lead) return Response.json({ skipped: true })

  const adminUrl = `${Deno.env.get('ADMIN_URL') ?? 'https://aletindia.com/admin/leads'}?lead=${lead.id}`
  const who = lead.company_name ? `${lead.full_name} (${lead.company_name})` : lead.full_name
  const rows: [string, unknown][] = [
    ['Name', lead.full_name],
    ['Company', lead.company_name],
    ['Email', lead.business_email],
    ['Phone', lead.phone_number ? `${lead.phone_country_code ?? ''} ${lead.phone_number}` : null],
    ['Country', lead.country],
    ['Service', lead.service_name],
    ['Budget', lead.budget_range],
    ['Expected start', lead.expected_start],
    ['Source', [lead.utm_source || lead.source, lead.landing_page].filter(Boolean).join(' · ')],
  ]
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#0f1b33">
    <h2 style="margin:0 0 12px">New lead: ${escapeHtml(who)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">${rows
      .filter(([, value]) => value)
      .map(([label, value]) => `<tr><td style="color:#5b6b85">${label}</td><td><b>${escapeHtml(value)}</b></td></tr>`)
      .join('')}</table>
    ${lead.project_details ? `<p style="white-space:pre-wrap;background:#f4f7fb;padding:12px;border-radius:8px">${escapeHtml(lead.project_details)}</p>` : ''}
    <p><a href="${escapeHtml(adminUrl)}" style="background:#0b57d0;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Open in admin</a></p>
  </div>`

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, reply_to: lead.business_email, subject: `New lead: ${who}`, html }),
  })
  if (!response.ok) {
    console.error('lead-alert: Resend failed', response.status, await response.text())
    await releaseLead(lead.id)
    return Response.json({ error: 'send failed' }, { status: 502 })
  }
  return Response.json({ sent: true })
})
