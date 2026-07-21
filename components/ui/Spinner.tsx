/** Small brass loading spinner. `label` is announced to screen readers. */
export function Spinner({
  label = "Loading…",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 py-10 text-ink-500 ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-2 border-cream-200 border-t-brass-600"
      />
      <span className="text-sm">{label}</span>
    </div>
  );
}
