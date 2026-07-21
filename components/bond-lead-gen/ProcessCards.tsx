import { Reveal } from "./Reveal";
import { PROCESS_STEPS } from "./content";

/* eslint-disable @next/next/no-img-element */

/** "The Lead Growth Process" — 3 icon cards on the dark section. */
export function ProcessCards() {
  return (
    <section className="bg-ink px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal
          as="h2"
          className="mb-12 text-center text-3xl font-bold text-white sm:text-4xl"
        >
          The Lead Growth Process
        </Reveal>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal
              key={step.label}
              delayMs={i * 120}
              className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-10 text-center"
            >
              <img
                src={step.icon}
                alt={step.alt}
                className="mb-6 h-24 w-24 object-contain"
              />
              <h3 className="text-2xl font-semibold text-white">{step.label}</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/80">
                {step.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
