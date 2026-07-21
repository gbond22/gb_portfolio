import Image from "next/image";
import { Container } from "./ui/Container";
import { IconLink } from "./ui/IconLink";
import { site, socialLinks } from "@/content/site";

/** First impression: name, headline, intro, photo, and contact links. */
export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-forest text-cream"
    >
      {/* subtle brass hairline at the bottom edge */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-brass/40" />

      <Container className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <h1 className="font-serif text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            {site.name}
          </h1>

          {/* Credential + Northeastern affiliation. The logo is a PNG from
              content/site.ts (`neuLogo`) — drop your file in /public/images/. */}
          <div className="mt-4 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element --
                plain <img> keeps the logo's natural aspect ratio at a fixed
                height without needing to hardcode its pixel dimensions. */}
            <img
              src={site.neuLogo}
              alt={site.neuLogoAlt}
              className="h-9 w-auto shrink-0"
            />
            <span aria-hidden="true" className="h-8 w-px bg-brass/40" />
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-brass-300">
              {site.headline}
            </p>
          </div>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            {site.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/#projects"
              className="inline-flex items-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-forest-800 transition-colors hover:bg-brass-300"
            >
              View my work
            </a>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <IconLink key={link.label} link={link} />
              ))}
            </div>
          </div>
        </div>

        {/* Photo. TODO: replace /public/placeholder/portrait.svg with your image
            (see content/site.ts `photo`). A 4:5 portrait works best. */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-brass/30 bg-forest-600 shadow-2xl">
            <Image
              src={site.photo}
              alt={site.photoAlt}
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 400px"
              className="object-cover"
            />
          </div>
          {/* decorative brass frame offset */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-2xl border border-brass/40"
          />
        </div>
      </Container>
    </section>
  );
}
