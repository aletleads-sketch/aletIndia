import Link from "next/link";
import { CaseStudiesBrowser } from "@/components/case-studies-browser";
import { Breadcrumb } from "@/components/page-hero";
import { loadCaseStudies, loadFields } from "@/lib/site-content";

export async function CaseStudiesIndex() {
  const [{ index: caseStudyIndexEntries, studies }, copy] = await Promise.all([loadCaseStudies(), loadFields("/case-studies#hero")]);
  return (
    <section className="hero-mesh relative overflow-hidden text-white">
      <div className="dot-grid pointer-events-none absolute inset-0" />
      <div className="orb pointer-events-none absolute top-20 -right-24 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
      <div className="orb orb-b pointer-events-none absolute top-[40%] -left-24 h-80 w-80 rounded-full bg-brand-2/30 blur-3xl" />
      <div className="orb pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[92rem] px-5 pt-36 pb-10 sm:px-8 lg:pt-40 xl:px-12">
        <Breadcrumb crumb={copy.crumb} className="rise" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-3xl">
            <p className="rise d1 text-xs font-bold tracking-[0.32em] text-brand-2 uppercase">
              {copy.eyebrowBefore} {caseStudyIndexEntries.length} {copy.eyebrowAfter}
            </p>
            <h1 className="rise d1 mt-4 text-5xl leading-[0.95] font-extrabold tracking-tight text-balance sm:text-7xl">
              {copy.title}{" "}
              <span className="text-gradient">{copy.accent}</span>
            </h1>
          </div>
          <p className="rise d2 max-w-sm text-sm leading-6 text-white/65 sm:text-base">
            {copy.text}
          </p>
        </div>
      </div>

      <CaseStudiesBrowser
        embedded
        entries={caseStudyIndexEntries}
        copy={{ openStudy: copy.openStudy, footnote: copy.footnote, footnoteLink: copy.footnoteLink }}
      />

      {/* Plain links to every published study, so visitors and search engines can reach each one directly. */}
      {studies.length > 0 ? (
        <nav aria-label={copy.allTitle} className="relative mx-auto w-full max-w-[92rem] px-5 pb-20 sm:px-8 xl:px-12">
          <h2 className="text-xs font-bold tracking-[0.32em] text-brand-2 uppercase">{copy.allTitle}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {studies.map((study) => (
              <li key={study.slug}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group block h-full rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-brand-2/60 hover:bg-white/10"
                >
                  <span className="text-[11px] font-bold tracking-[0.2em] text-white/50 uppercase">{study.client}</span>
                  <span className="mt-2 block text-base leading-snug font-semibold text-white group-hover:text-brand-2">{study.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </section>
  );
}
