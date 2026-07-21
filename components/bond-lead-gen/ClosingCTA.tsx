import { Reveal } from "./Reveal";
import { ArchiveBadge } from "./ArchiveBadge";

/** Closing CTA — the original headline, with the archive notice replacing the
    removed Calendly booking widget. */
export function ClosingCTA() {
  return (
    <section className="bg-ink px-6 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-white sm:text-5xl">
          Like What You See?
        </h2>
        <p className="mt-4 text-xl font-medium text-white/90">
          Book a call so we can chat!
        </p>
        <div className="mt-10">
          <ArchiveBadge variant="banner" />
        </div>
      </Reveal>
    </section>
  );
}
