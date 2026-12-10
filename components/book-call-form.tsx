"use client";

import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { CountryCodeSelect } from "@/components/country-code-select";
import { CustomCaptcha, type CaptchaResponse } from "@/components/custom-captcha";
import { useSiteContent } from "@/components/site-content-provider";
import { SUPABASE_URL } from "@/lib/cms-client";

const fieldClass =
  "w-full rounded-full border border-[#d8dde8] bg-white px-5 py-3.5 text-[0.95rem] text-ink outline-none transition placeholder:text-[#9aa3b5] focus:border-ink/40 focus:ring-4 focus:ring-ink/5";

/** Office hours the team takes calls in, India time (IST, UTC+5:30), Monday to Friday. */
const IST_OFFSET_MIN = 330;
const FIRST_SLOT_IST = { h: 11, m: 0 };
const LAST_SLOT_IST = { h: 23, m: 30 };
const SLOT_MINUTES = 30;
/** Slots are only offered between these local hours of the visitor, so nobody is asked to call at 3 am. */
const VISITOR_DAY = { from: 8, to: 21 };
const DAYS_AHEAD = 14;
const MIN_NOTICE_HOURS = 12;

type Slot = { start: Date; dayKey: string };

function istParts(date: Date) {
  const shifted = new Date(date.getTime() + IST_OFFSET_MIN * 60_000);
  return { y: shifted.getUTCFullYear(), mo: shifted.getUTCMonth(), d: shifted.getUTCDate(), wd: shifted.getUTCDay() };
}

/** Every open call slot in the next two weeks, keyed by the visitor's own local date. */
function buildSlots(now: Date, timeZone: string): Slot[] {
  const dayKeyFormat = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const hourFormat = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const today = istParts(now);
  const earliest = now.getTime() + MIN_NOTICE_HOURS * 3_600_000;
  const slots: Slot[] = [];
  for (let offset = 0; offset <= DAYS_AHEAD; offset++) {
    const dayStartUtc = Date.UTC(today.y, today.mo, today.d + offset);
    const weekday = new Date(dayStartUtc).getUTCDay();
    if (weekday === 0 || weekday === 6) continue;
    for (let minutes = FIRST_SLOT_IST.h * 60 + FIRST_SLOT_IST.m; minutes <= LAST_SLOT_IST.h * 60 + LAST_SLOT_IST.m; minutes += SLOT_MINUTES) {
      const start = new Date(dayStartUtc + (minutes - IST_OFFSET_MIN) * 60_000);
      if (start.getTime() < earliest) continue;
      const [hour, minute] = hourFormat.format(start).split(":").map(Number);
      const local = hour + minute / 60;
      if (local < VISITOR_DAY.from || local > VISITOR_DAY.to) continue;
      slots.push({ start, dayKey: dayKeyFormat.format(start) });
    }
  }
  return slots;
}

const noSubscribe = () => () => {};

function visitorTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

export function BookCallForm() {
  const { company, services, inquireForm: copy } = useSiteContent();
  // Slots depend on the visitor's clock and time zone, so they are only built in the browser.
  const timeZone = useSyncExternalStore(noSubscribe, visitorTimeZone, () => "");
  const slots = useMemo(() => (timeZone ? buildSlots(new Date(), timeZone) : []), [timeZone]);
  const days = useMemo(() => [...new Set(slots.map((slot) => slot.dayKey))].slice(0, 10), [slots]);
  const [pickedDay, setDay] = useState("");
  const day = pickedDay || days[0] || "";
  const [slotIso, setSlotIso] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [captcha, setCaptcha] = useState<CaptchaResponse | null>(null);
  const [captchaRefreshKey, setCaptchaRefreshKey] = useState(0);

  const dayLabel = (key: string) =>
    new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${key}T12:00:00Z`));
  const localTime = (date: Date) => new Intl.DateTimeFormat("en-GB", { timeZone, hour: "numeric", minute: "2-digit", hour12: true }).format(date);
  const fullLocal = (date: Date) =>
    new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).format(date);
  const fullIst = (date: Date) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).format(date);

  const daySlots = slots.filter((slot) => slot.dayKey === day);
  const chosen = slots.find((slot) => slot.start.toISOString() === slotIso);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!chosen) {
      setError("Please pick a time for the call.");
      return;
    }
    if (!captcha) {
      setError(copy.captchaMissing);
      return;
    }
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) || "").trim();
    const callLocal = `${fullLocal(chosen.start)} (${timeZone})`;
    const callIst = `${fullIst(chosen.start)} IST`;
    const notes = read("details");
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
          timeline: `Call: ${callIst}`,
          project_details: [
            "BOOK A CALL REQUEST (30 minutes)",
            `India time: ${callIst}`,
            `Client's time: ${callLocal}`,
            notes ? `\nNotes: ${notes}` : "",
          ].join("\n").trim(),
          captcha_id: captcha.id,
          captcha_answer: captcha.answer,
          website: read("website"),
          source: "book_a_call",
          landing_page: window.location.pathname,
          utm_source: params.get("utm_source"),
          utm_medium: params.get("utm_medium"),
          utm_campaign: params.get("utm_campaign"),
          form_version: "book_call_v1",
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

  if (sent && chosen) {
    return (
      <div className="rounded-[1.75rem] bg-[#f4f5f8] p-8 text-ink sm:p-10">
        <span className="bg-brand-gradient flex h-12 w-12 items-center justify-center rounded-2xl text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {/* Same classes as the enquiry form's success heading: the GTM "generate_lead" trigger watches for them. */}
        <p className="mt-6 text-2xl font-extrabold">Call request received</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          You asked for <strong className="text-ink">{fullLocal(chosen.start)}</strong> ({timeZone}). We will confirm the time and
          send a meeting link to your email, usually within a few working hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] bg-[#f4f5f8] p-6 text-ink sm:p-8 lg:p-10">
      <div className="grid gap-6">
        <fieldset className="grid gap-3">
          <legend className="text-sm font-medium text-[#4b5568]">
            1. Pick a day <span className="text-accent">*</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {!timeZone ? <span className="text-sm text-muted">Loading available times…</span> : null}
            {days.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setDay(key);
                  setSlotIso("");
                }}
                aria-pressed={day === key}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                  day === key ? "border-ink bg-ink text-white" : "border-[#d8dde8] bg-white text-ink hover:border-ink/40"
                }`}
              >
                {dayLabel(key)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="grid gap-3">
          <legend className="text-sm font-medium text-[#4b5568]">
            2. Pick a time <span className="text-accent">*</span>
            <span className="mt-1 block text-xs text-muted">Times are shown in your time zone: {timeZone}</span>
          </legend>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {daySlots.map((slot) => {
              const iso = slot.start.toISOString();
              const active = slotIso === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setSlotIso(iso)}
                  aria-pressed={active}
                  className={`rounded-full border px-3 py-2 text-sm font-bold transition ${
                    active ? "border-ink bg-ink text-white" : "border-[#d8dde8] bg-white text-ink hover:border-ink/40"
                  }`}
                >
                  {localTime(slot.start)}
                </button>
              );
            })}
          </div>
        </fieldset>

        <p className="text-sm font-medium text-[#4b5568]">3. Your details</p>
        <Field label={copy.nameLabel} name="name" placeholder={copy.namePlaceholder} autoComplete="name" required />
        <Field label={copy.emailLabel} name="email" type="email" placeholder={copy.emailPlaceholder} autoComplete="email" required />
        <div className="grid gap-2">
          <span className="text-sm font-medium text-[#4b5568]">
            {copy.phoneLabel} <span className="text-accent">*</span>
          </span>
          <div className="grid grid-cols-[minmax(6.75rem,8.5rem)_1fr] gap-2.5">
            <CountryCodeSelect />
            <input name="mobile" type="tel" required placeholder={copy.phonePlaceholder} autoComplete="tel-national" className={fieldClass} />
          </div>
        </div>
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
        disabled={sending || !captcha || !chosen}
        className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? copy.sending : chosen ? `Request call: ${dayLabel(chosen.dayKey)}, ${localTime(chosen.start)}` : "Pick a time to continue"}
      </button>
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
