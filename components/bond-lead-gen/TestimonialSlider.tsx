"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "./content";

/* eslint-disable @next/next/no-img-element */

const AUTOPLAY_MS = 4000; // original used a 4s delay

/** Light cream testimonial card carousel: auto-advance + arrows + dots. */
export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  // Auto-advance (respects reduced-motion and pauses on hover/focus).
  useEffect(() => {
    if (paused) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, count]);

  const t = TESTIMONIALS[index];

  return (
    <section className="bg-ink px-6 py-16 sm:py-20">
      <div
        className="mx-auto max-w-3xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {/* Big green quote mark */}
        <div
          aria-hidden
          className="text-center text-6xl font-bold leading-none text-brand"
        >
          &ldquo;
        </div>

        <div className="relative mt-2 rounded-2xl bg-cream px-6 py-10 sm:px-12">
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-ink transition-colors hover:bg-black/5"
            >
              <ChevronLeft className="size-5" />
            </button>

            <div className="min-w-0 flex-1 text-center" aria-live="polite">
              <p className="text-2xl font-semibold italic leading-snug text-ink sm:text-3xl">
                {t.pre}
                <span className="bg-gradient-to-b from-transparent from-[85%] to-brand to-[85%]">
                  {t.highlight}
                </span>
                {t.post}
              </p>
              <div className="mt-6 flex flex-col items-center gap-2">
                <img
                  src={t.logo}
                  alt={t.logoAlt}
                  className="h-12 w-auto object-contain"
                />
                <div>
                  <div className="font-semibold text-ink">{t.name}</div>
                  <div className="text-xs text-ink/70">{t.role}</div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-ink transition-colors hover:bg-black/5"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          {/* Dots */}
          <div className="mt-6 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-brand" : "w-2 bg-black/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
