import { ChevronDown } from "lucide-react";
import { BookACallButton } from "./BookACallButton";
import { IMG, SERVICES_DROPDOWN } from "./content";

/* eslint-disable @next/next/no-img-element -- static archived exhibit; plain
   <img> keeps logo/icon aspect ratios without hardcoding pixel dimensions. */

/**
 * Dark nav bar reproducing the original: Services dropdown (CSS-hover, inert
 * links), centered logo, Process link (inert), and an archived Book-A-Call.
 */
export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-white bg-ink">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        {/* Services dropdown (inert) */}
        <div className="group relative hidden md:block">
          <div className="flex cursor-default items-center gap-1 text-lg font-semibold text-brand">
            <ChevronDown className="size-4" aria-hidden />
            Services
          </div>
          <div className="invisible absolute left-0 top-full z-10 min-w-44 -translate-y-1 rounded-lg border border-white/15 bg-ink p-1 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
            {SERVICES_DROPDOWN.map((s) => (
              <span
                key={s}
                className="block cursor-default rounded-md px-3 py-2 text-sm font-medium text-white/80"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Logo */}
        <img
          src={`${IMG}/logo.png`}
          alt="Bond Lead Gen"
          className="h-9 w-auto md:h-10"
        />

        {/* Right side */}
        <div className="flex items-center gap-5">
          <span className="hidden cursor-default text-lg font-semibold text-brand sm:inline">
            Process
          </span>
          <BookACallButton variant="nav" />
        </div>
      </nav>
    </header>
  );
}
