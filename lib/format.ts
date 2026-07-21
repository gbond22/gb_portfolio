/** Format an ISO date string (YYYY-MM-DD) as e.g. "July 16, 2026". */
export function formatDate(iso: string): string {
  if (!iso) return "";
  // Parse as UTC to avoid off-by-one from local timezone.
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
