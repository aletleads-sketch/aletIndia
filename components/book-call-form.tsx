"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { CountryCodeSelect } from "@/components/country-code-select";
import { CustomCaptcha, type CaptchaResponse } from "@/components/custom-captcha";
import { useSiteContent } from "@/components/site-content-provider";
import { SUPABASE_URL } from "@/lib/cms-client";

const fieldClass =
  "w-full rounded-full border border-[#d8dde8] bg-white px-5 py-3.5 text-[0.95rem] text-ink outline-none transition placeholder:text-[#9aa3b5] focus:border-ink/40 focus:ring-4 focus:ring-ink/5";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
/** Parts of the visitor's own day, in their local hours. */
const PERIODS = [
  { key: "morning", label: "Morning", hint: "8 am – 12 pm", from: 8, to: 12 },
  { key: "afternoon", label: "Afternoon", hint: "12 – 5 pm", from: 12, to: 17 },
  { key: "evening", label: "Evening", hint: "5 – 9 pm", from: 17, to: 21 },
] as const;
const CONTACT_WAYS = ["Email", "WhatsApp", "Phone call"] as const;
const IST_OFFSET_MIN = 330;

const noSubscribe = () => () => {};

function visitorTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

/** "1:30 pm" style label for a number of minutes after midnight, wrapped to one day. */
function clock(totalMinutes: number) {
  const minutes = ((totalMinutes % 1440) + 1440) % 1440;
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const suffix = hour < 12 ? "am" : "pm";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return minute ? `${h12}:${String(minute).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
}

function toggle<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

/**
 * "Request a different time" form for visitors who cannot find a slot on the Google booking page.
 * It sends a lead (source "book_a_call_request") with the visitor's preferred days and times, converted to India time for the team.
 */
export function BookCallForm() {
  const { company, services, inquireForm: copy } = useSiteContent();
  // The visitor's time zone is only known in the browser.
  const timeZone = useSyncExternalStore(noSubscribe, visitorTimeZone, () => "");
  const [days, setDays] = useState<string[]>([]);
  const [periods, setPeriods] = useState<string[]>([]);
  const [contactWay, setContactWay] = useState<(typeof CONTACT_WAYS)[number]>("Email");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [captcha, setCaptcha] = useState<CaptchaResponse | null>(null);
  const [captchaRefreshKey, setCaptchaRefreshKey] = useState(0);

  const whatsappNumber = (company.phoneHref || company.phone || "").replace(/\D/g, "");
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Alet India Softwares, I'd like to book a call about my project.")}`
    : "";

  /** The visitor's chosen part of the day, also given in India time so the team can plan without converting. */
  function periodWithIst(key: string) {
    const period = PERIODS.find((item) => item.key === key);
    if (!period) return key;
    const visitorOffset = -new Date().getTimezoneOffset();
    const shift = IST_OFFSET_MIN - visitorOffset;
    return `${period.label} (${period.hint} their time = ${clock(period.from * 60 + shift)} – ${clock(period.to * 60 + shift)} IST)`;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!captcha) {
      setError(copy.captchaMissing);
      return;
    }
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) || "").trim();
    const otherTime = read("otherTime");
    if (!days.length && !periods.length && !otherTime) {
      setError("Please tell us which days or times suit you.");
      return;
    }
    const notes = read("details");
    const dayText = days.length ? days.join(", ") : "Any day";
    const timeText = periods.length ? periods.map(periodWithIst).join("; ") : "Any time";
    setSending(true);
    setError("");
    try {
      const params = new URLSearchParams(window.location.search);
      const response = await fetch(`${SUPABASE_URL}/functions/v1/lead-intake-secure`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          full_name: read("name"),
          business_email: read("email"),
          phone: read("mobile"),
          country: read("country"),
          country_code: read("countryCode"),
          country_iso: read("countryIso"),
          service: read("service"),
          timeline: `Call request: ${dayText}${periods.length ? `, ${periods.join("/")}` : ""}`.slice(0, 200),
          project_details: [
            "CALL REQUEST: none of the online booking times suited them. Please reply with 2-3 time options and a Google Meet link.",
            `Their time zone: ${timeZone || "unknown"}`,
            `Days: ${dayText}`,
            `Times: ${timeText}`,
            otherTime ? `Their note on timing: ${otherTime}` : "",
            `Preferred contact: ${contactWay}`,
            notes ? `\nAbout the project: ${notes}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
          captcha_id: captcha.id,
          captcha_answer: captcha.answer,
          website: read("website"),
          source: "book_a_call_request",
          landing_page: window.location.pathname,
          utm_source: params.get("utm_source"),
          utm_medium: params.get("utm_medium"),
          utm_campaign: params.get("utm_campaign"),
          form_version: "book_call_request_v2",
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(result.error || copy.sendFailed);
      setSent(true);
    } catch (submitError) {
      setError(submitError instanceof Error && submitError.message !== "Failed to fetch" ? submitError.message : copy.sendFailed);
      setCaptchaRefreshKey((current) => current + 1);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-[1.75rem] bg-[#f4f5f8] p-8 text-ink sm:p-10">
        <span className="bg-brand-gradient flex h-12 w-12 items-center justify-center rounded-2xl text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {/* Same classes as the enquiry form's success heading: the GTM "generate_lead" trigger watches for them. */}
        <p className="mt-6 text-2xl font-extrabold">Thanks, we have your request</p>
        <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-muted">
          <li>
            <strong className="text-ink">Within one working day</strong> we will send you 2–3 time options that match what you asked for.
          </li>
          <li>Once you pick one, you get a calendar invite with a Google Meet link.</li>
          <li>We will contact you by {contactWay === "Phone call" ? "phone" : contactWay}.</li>
        </ul>
        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"
          >
            In a hurry? Message us on WhatsApp
          </a>
        ) : null}
      </div>
    );
  }

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-bold transition ${
      active ? "border-ink bg-ink text-white" : "border-[#d8dde8] bg-white text-ink hover:border-ink/40"
    }`;

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] bg-[#f4f5f8] p-6 text-ink sm:p-8 lg:p-10">
      <div className="grid gap-6">
        <fieldset className="grid gap-3">
          <legend className="text-sm font-medium text-[#4b5568]">1. Which days suit you? Weekends are fine too.</legend>
          <div className="flex flex-wrap gap-2">
            {DAYS.map((day) => (
              <button key={day} type="button" onClick={() => setDays((current) => toggle(current, day))} aria-pressed={days.includes(day)} className={chip(days.includes(day))}>
                {day}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="grid gap-3">
          <legend className="text-sm font-medium text-[#4b5568]">
            2. What time of day?
            {timeZone ? <span className="mt-1 block text-xs text-muted">In your own time zone: {timeZone}</span> : null}
          </legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {PERIODS.map((period) => {
              const active = periods.includes(period.key);
              return (
                <button
                  key={period.key}
                  type="button"
                  onClick={() => setPeriods((current) => toggle(current, period.key))}
                  aria-pressed={active}
                  className={`rounded-2xl border px-4 py-3 text-left transition ${
                    active ? "border-ink bg-ink text-white" : "border-[#d8dde8] bg-white text-ink hover:border-ink/40"
                  }`}
                >
                  <span className="block text-sm font-bold">{period.label}</span>
                  <span className={`block text-xs ${active ? "text-white/75" : "text-muted"}`}>{period.hint}</span>
                </button>
              );
            })}
          </div>
          <input name="otherTime" type="text" maxLength={160} placeholder="Or tell us, e.g. “Tuesday after 6 pm” or “Saturday morning”" className={fieldClass} />
        </fieldset>

        <p className="text-sm font-medium text-[#4b5568]">3. Your details</p>
        <Field label={copy.nameLabel} name="name" placeholder={copy.namePlaceholder} autoComplete="name" required />
        <Field label={copy.emailLabel} name="email" type="email" placeholder={copy.emailPlaceholder} autoComplete="email" required />
        <div className="grid gap-2">
          <span className="text-sm font-medium text-[#4b5568]">
            {copy.phoneLabel}
            {contactWay !== "Email" ? <span className="text-accent"> *</span> : <span className="text-muted"> (optional)</span>}
          </span>
          <div className="grid grid-cols-[minmax(6.75rem,8.5rem)_1fr] gap-2.5">
            <CountryCodeSelect />
            <input name="mobile" type="tel" required={contactWay !== "Email"} placeholder={copy.phonePlaceholder} autoComplete="tel-national" className={fieldClass} />
          </div>
        </div>
        <fieldset className="grid gap-3">
          <legend className="text-sm font-medium text-[#4b5568]">How should we get back to you?</legend>
          <div className="flex flex-wrap gap-2">
            {CONTACT_WAYS.map((way) => (
              <button key={way} type="button" onClick={() => setContactWay(way)} aria-pressed={contactWay === way} className={chip(contactWay === way)}>
                {way}
              </button>
            ))}
          </div>
          {contactWay !== "Email" ? <span className="text-xs text-muted">Please add your phone number above.</span> : null}
        </fieldset>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-[#4b5568]">{copy.serviceLabel}</span>
          <select name="service" defaultValue={services[0]?.title} className={fieldClass}>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-[#4b5568]">What would you like to discuss?</span>
          <textarea
            name="details"
            rows={4}
            placeholder="A few lines about your idea or project"
            className="w-full resize-y rounded-[1.25rem] border border-[#d8dde8] bg-white px-5 py-3.5 text-[0.95rem] text-ink outline-none transition placeholder:text-[#9aa3b5] focus:border-ink/40 focus:ring-4 focus:ring-ink/5"
          />
        </label>
        <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label>
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <CustomCaptcha onChange={setCaptcha} refreshKey={captchaRefreshKey} />
      </div>

      {error ? (
        <p role="alert" className="mt-6 rounded-2xl bg-red-50 px-5 py-4 text-sm leading-6 text-red-700">
          {error} {copy.tryAgain}{" "}
          <a href={`mailto:${company.email}`} className="font-bold underline">
            {company.email}
          </a>
          .
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending || !captcha}
        className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? copy.sending : "Send my preferred times"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">We reply within one working day with time options and a Google Meet link.</p>
    </form>
  );
}

function Field({ label, name, type = "text", placeholder, required, autoComplete }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean; autoComplete?: string }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-[#4b5568]">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <input name={name} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete} className={fieldClass} />
    </label>
  );
}
