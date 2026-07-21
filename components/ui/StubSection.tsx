import { Section } from "./Section";

/**
 * Reusable "coming soon" placeholder for stubbed sections (Photos, Reading,
 * and any future pages). Keeps stubs visually consistent and clearly marked
 * as TODO so they're easy to find and flesh out later.
 */
export function StubSection({
  eyebrow,
  title,
  description,
  todos,
}: {
  eyebrow: string;
  title: string;
  description: string;
  todos: string[];
}) {
  return (
    <Section eyebrow={eyebrow} title={title} intro={description} className="pt-24">
      <div className="rounded-xl border border-dashed border-brass/50 bg-cream-100 p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-brass-600">
          🚧 Placeholder — not built yet
        </p>
        <p className="mt-3 text-ink-500">
          This section is stubbed intentionally. To build it out:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-ink-500">
          {todos.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
