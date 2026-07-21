import { Archive } from "lucide-react";

/**
 * Tasteful "archived" indicator shown where the live booking used to be.
 * `variant="pill"` is a compact inline chip; `variant="banner"` is the larger
 * notice used in place of the removed Calendly widget.
 */
export function ArchiveBadge({
  variant = "pill",
  className = "",
}: {
  variant?: "pill" | "banner";
  className?: string;
}) {
  if (variant === "banner") {
    return (
      <div
        role="note"
        className={`mx-auto flex max-w-xl items-start gap-3 rounded-2xl border border-brand/40 bg-brand/10 px-6 py-5 text-left ${className}`}
      >
        <Archive className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
        <p className="text-sm leading-relaxed text-white/80">
          <span className="font-semibold text-white">Archived project.</span>{" "}
          This was a live lead-generation site; the booking widget has been
          removed and booking is disabled in this preserved exhibit.
        </p>
      </div>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-3 py-1 text-xs font-medium text-white/70 ${className}`}
    >
      <Archive className="size-3.5" aria-hidden />
      Archived — booking disabled
    </span>
  );
}
