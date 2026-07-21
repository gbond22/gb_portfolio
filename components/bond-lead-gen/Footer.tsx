import { IMG } from "./content";

// Inline LinkedIn glyph (lucide-react dropped brand icons).
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.78v2.2h.07c.67-1.2 2.3-2.46 4.73-2.46 5.06 0 6 3.32 6 7.64V24h-5v-6.77c0-1.61-.03-3.69-2.25-3.69-2.25 0-2.6 1.76-2.6 3.57V24h-5V8z" />
    </svg>
  );
}

/* eslint-disable @next/next/no-img-element */

/** Footer: logo, copyright, LinkedIn. */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-4">
          <img
            src={`${IMG}/footer-logo.png`}
            alt="Bond Lead Gen"
            className="h-12 w-auto object-contain"
          />
          <span className="text-sm text-white/60">© 2023 Bond Lead Gen</span>
        </div>
        <a
          href="https://www.linkedin.com/company/bondwebworks/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bond WebWorks on LinkedIn"
          className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand hover:text-brand"
        >
          <LinkedInIcon className="size-5" />
        </a>
      </div>
    </footer>
  );
}
