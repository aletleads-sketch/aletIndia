"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Floating "Book a call" button next to the WhatsApp button: an icon above it on phones, a labelled pill beside it on larger screens. */
export function BookCallButton() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/embeds") || pathname?.startsWith("/book-a-call")) return null;

  return (
    <Link
      href="/book-a-call"
      aria-label="Book a free 30-minute call"
      data-gtm="floating-book-call"
      className="bg-brand-gradient fixed bottom-[5.5rem] right-6 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgb(79_70_229_/_0.75)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:bottom-8 sm:right-[6.5rem] sm:w-auto sm:px-5"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
        <path d="M8 2.5v4M16 2.5v4M3 9.5h18M8 14h3M8 17h6" />
      </svg>
      <span className="hidden sm:inline">Book a call</span>
    </Link>
  );
}
