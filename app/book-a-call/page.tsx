import type { Metadata } from "next";
import { BookCallForm } from "@/components/book-call-form";
import { Breadcrumb, HeroTitle, Wave } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { canonical } from "@/lib/seo";
import { withSeoOverrides } from "@/lib/seo-overrides";
import { loadSiteContent } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  return withSeoOverrides("/book-a-call", {
    alternates: canonical("/book-a-call"),
    title: "Book a Free 30-Minute Call | Alet India Softwares",
    description:
      "Pick a time that suits you and talk to our team about your app or web project. Times are shown in your own time zone, with good overlap for the UK, Ireland and the US.",
  });
}

/** Google Calendar appointment schedule on aletdev2@gmail.com ("Free 30-minute call with Alet India Softwares"). */
const GOOGLE_BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0VPgEuczXq2dGSDicx5mjuJDg4w3iI1gXTmkcTwlX2atGNC-A3-upm48MO_Z_Z_HN3RLw_hKcB";

const points = [
  { title: "30 minutes, free", text: "Talk through your idea, scope and budget with no obligation." },
  { title: "Your time zone", text: "Slots are shown in your local time. We overlap 6 to 8 hours with the UK and about 4 hours with US Eastern." },
  { title: "Clear next steps", text: "After the call we send a written proposal with scope, timeline and cost. Projects start from USD 8,000." },
  { title: "NDA on request", text: "We are happy to sign an NDA before you share details, and you own 100% of the code." },
];

export default async function BookACallPage() {
  const { company } = await loadSiteContent();
  return (
    <>
      <section className="hero-mesh relative overflow-hidden text-white">
        <div className="dot-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[92rem] px-5 pt-36 pb-24 sm:px-8 lg:pt-40 xl:px-12">
          <Breadcrumb crumb="Book a Call" className="rise" />
          <HeroTitle title="Book a free" accent="30-minute call" />
          <p className="rise d2 mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            Choose a day and time that works for you. You get a calendar invite with a Google Meet link straight away.
          </p>
        </div>
        <Wave />
      </section>

      <section className="mx-auto grid w-full max-w-[92rem] gap-10 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[1.35fr_0.65fr] xl:px-12">
        <Reveal className="overflow-hidden rounded-[2.5rem] bg-white p-2 ring-1 ring-line shadow-[0_30px_70px_-35px_rgb(30_27_75_/_0.45)]">
          <iframe
            title="Book a free 30-minute call with Alet India Softwares"
            src={`${GOOGLE_BOOKING_URL}?gv=true`}
            className="h-[60rem] w-full rounded-[2rem] border-0 md:h-[48rem]"
            loading="lazy"
          />
          <p className="px-5 py-4 text-sm text-muted">
            No time that suits you?{" "}
            <a href="#request-a-time" className="font-bold text-ink underline-offset-4 hover:underline">
              Tell us when you are free
            </a>
            . Booking page not loading?{" "}
            <a href={GOOGLE_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline-offset-4 hover:underline">
              Open it in a new tab
            </a>
            .
          </p>
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-4">
          {points.map((point) => (
            <div key={point.title} className="rounded-3xl bg-surface px-7 py-6 ring-1 ring-line">
              <p className="text-lg font-extrabold">{point.title}</p>
              <p className="mt-2 text-[0.98rem] leading-7 text-ink/75">{point.text}</p>
            </div>
          ))}
          <p className="px-2 text-sm leading-6 text-muted">
            Prefer to write? Email{" "}
            <a href={`mailto:${company.email}`} className="font-bold text-ink underline-offset-4 hover:underline">
              {company.email}
            </a>{" "}
            or call{" "}
            <a href={company.phoneHref} className="font-bold text-ink underline-offset-4 hover:underline">
              {company.phone}
            </a>
            .
          </p>
        </Reveal>
      </section>

      <section id="request-a-time" className="scroll-mt-28 bg-surface">
        <div className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 md:py-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            None of these times work? <span className="text-gradient-dark">Tell us when suits you</span>
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Weekends, early mornings or late evenings are fine. Share what works for you and within one working day we will send you
            time options and a Google Meet link.
          </p>
          <div className="mt-8 rounded-[2.5rem] bg-white p-3 ring-1 ring-line">
            <BookCallForm />
          </div>
        </div>
      </section>
    </>
  );
}
