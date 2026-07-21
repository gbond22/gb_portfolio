/** Small pill used for project tags / tech labels. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-cream-200 bg-cream px-2.5 py-0.5 text-xs font-medium text-forest-600">
      {children}
    </span>
  );
}
