/**
 * The original "Book A Call" CTA, preserved visually but inert (archived).
 * Rendered as a disabled <button> with reduced emphasis and a tooltip noting
 * it's archived — no booking is wired.
 */
export function BookACallButton({
  variant = "primary",
  className = "",
}: {
  variant?: "primary" | "nav";
  className?: string;
}) {
  const base =
    "cursor-not-allowed select-none font-bold text-white opacity-60 transition-opacity";
  const styles =
    variant === "primary"
      ? "rounded-[15px] border-[3px] border-white bg-brand px-8 py-4 text-lg sm:text-xl"
      : "rounded-[12px] border-2 border-brand bg-transparent px-5 py-2 text-base";
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      title="Archived project — booking is disabled"
      className={`${base} ${styles} ${className}`}
    >
      Book A Call
    </button>
  );
}
