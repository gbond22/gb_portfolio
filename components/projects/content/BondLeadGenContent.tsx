"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* eslint-disable @next/next/no-img-element -- screenshots keep native aspect
   ratios in the masonry gallery without hardcoding sizes. */

const IMG = "/projects/bond-lead-gen";
const SCREENSHOTS = [
  { src: `${IMG}/blg-lp-1.png`, alt: "Bond Lead Gen landing page — screenshot 1" },
  { src: `${IMG}/blg-lp-2.png`, alt: "Bond Lead Gen landing page — screenshot 2" },
  { src: `${IMG}/blg-lp-3.png`, alt: "Bond Lead Gen landing page — screenshot 3" },
];
const AGENCY_LINKEDIN = "https://www.linkedin.com/company/bondwebworks/";

function ContentHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">
      {children}
    </h3>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.78v2.2h.07c.67-1.2 2.3-2.46 4.73-2.46 5.06 0 6 3.32 6 7.64V24h-5v-6.77c0-1.61-.03-3.69-2.25-3.69-2.25 0-2.6 1.76-2.6 3.57V24h-5V8z" />
    </svg>
  );
}

/**
 * Modal content for the Bond Lead Gen project card. Frames it as an archived
 * freelance landing-page build, links to the preserved live exhibit + agency
 * LinkedIn, and shows screenshots of the original site.
 */
export function BondLeadGenContent() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <p className="max-w-3xl text-sm leading-relaxed text-ink">
          <strong>Bond Lead Gen</strong> (under the{" "}
          <strong>Bond WebWorks</strong> agency banner) was a lead-generation
          landing page I designed and built end-to-end — a bold, high-contrast
          single-scroll site pitching AI-leveraged cold-outreach for tech
          companies. It was originally live, with a Calendly booking flow and a
          Vimeo VSL.
        </p>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-500">
          It’s preserved here as a portfolio exhibit: faithfully rebuilt in the
          portfolio’s React/Tailwind stack (not copied Webflow output), with its
          own dark navy / green theme, scroll animations, and a working
          testimonial carousel. Since the business is no longer active,{" "}
          <strong>booking is disabled</strong> and the VSL is self-hosted.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/projects/bond-lead-gen"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
          >
            View the site
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a
            href={AGENCY_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-forest px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
          >
            <LinkedInIcon className="size-4" />
            Agency LinkedIn
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <ContentHeading>Screenshots</ContentHeading>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-500">
          Captures of the original live site. Click any image to open it
          full-size.
        </p>
        <div className="gap-4 [column-fill:_balance] columns-1 sm:columns-2">
          {SCREENSHOTS.map((shot) => (
            <a
              key={shot.src}
              href={shot.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open full image: ${shot.alt}`}
              className="mb-4 block break-inside-avoid overflow-hidden rounded-lg border border-cream-200 bg-cream-100"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-300 hover:scale-[1.02]"
              />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
