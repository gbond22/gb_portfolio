import { Reveal } from "./Reveal";
import { SERVICES } from "./content";

/* eslint-disable @next/next/no-img-element */

/** "Our Services" — two alternating image + copy blocks. */
export function Services() {
  return (
    <section className="bg-ink px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal
          as="h2"
          className="mb-14 text-center text-3xl font-bold text-white sm:text-4xl"
        >
          Our Services
        </Reveal>

        <div className="space-y-16">
          {SERVICES.map((s) => (
            <Reveal
              key={s.title}
              className={`flex flex-col items-center gap-8 md:gap-12 ${
                s.align === "right" ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              <div className="w-full md:w-1/2">
                <img
                  src={s.image}
                  alt={s.alt}
                  className="mx-auto w-full max-w-md object-contain"
                />
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-white/80">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
