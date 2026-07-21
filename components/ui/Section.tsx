import type { ReactNode } from "react";
import { Container } from "./Container";

/**
 * A page section with an optional heading + eyebrow label.
 * `id` becomes the anchor target for nav links (e.g. #projects).
 */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      <Container>
        {(eyebrow || title) && (
          <header className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brass-600">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-serif text-4xl font-semibold text-forest sm:text-5xl">
                {title}
              </h2>
            )}
            {intro && <p className="mt-4 text-lg text-ink-500">{intro}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
