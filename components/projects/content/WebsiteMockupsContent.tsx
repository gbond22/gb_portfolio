"use client";

import { VideoPlayer } from "@/components/ui/VideoPlayer";

// Assets live in public/projects/smd/.
const WALKTHROUGH = "/projects/smd/smd-walkthrough.mp4";

// Gallery images. Add/remove entries here — the masonry layout adapts
// automatically. `caption` is optional.
// TODO: replace alt text / captions with real descriptions.
const IMAGES: { src: string; alt: string; caption?: string }[] = [
  { src: "/projects/smd/smd-1.png", alt: "SMD website mockup — screen 1" },
  { src: "/projects/smd/smd-2.png", alt: "SMD website mockup — screen 2" },
  { src: "/projects/smd/smd-3.png", alt: "SMD website mockup — screen 3" },
  { src: "/projects/smd/smd-4.png", alt: "SMD website mockup — screen 4" },
  {
    src: "/projects/smd/smd-feedback.png",
    alt: "SMD project feedback",
    caption: "Feedback",
  },
];

/** Section heading used throughout the modal content. */
function ContentHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">
      {children}
    </h3>
  );
}

/**
 * Content for the "Website Mockups" project card.
 * Rendered inside the generic <ProjectModal /> via content/registry.tsx.
 */
export function WebsiteMockupsContent() {
  return (
    <div className="space-y-8">
      {/* 1 — Description (TODO: replace placeholder copy) */}
      <section className="space-y-2">
        <p className="max-w-3xl text-sm leading-relaxed text-ink-500">
          {/* TODO: write the real project description. */}
          Full front-end and back-end UI/UX design and website build for a business
          client, Suspenseful Mobile Detailing (SMD). Watch the walkthrough
          below, then browse the individual mockup screens and feedback.
        </p>
        <p className="max-w-3xl text-sm italic leading-relaxed text-ink-500">
          Note: this website and business are no longer active, so no website
          link is provided.
        </p>
      </section>

      {/* 2 — Walkthrough video (first item below the description) */}
      <section className="space-y-3">
        <ContentHeading>Website Walkthrough</ContentHeading>
        <VideoPlayer src={WALKTHROUGH} title="SMD mockup walkthrough" />
      </section>

      {/* 3 — Responsive masonry gallery. CSS columns reflow by screen width
             (1 → 2 → 3 columns), and each image keeps its natural aspect
             ratio, so the layout stays aesthetic at any size. */}
      <section className="space-y-4">
        <ContentHeading>Mockups</ContentHeading>
        <div className="gap-4 [column-fill:_balance] columns-1 sm:columns-2 xl:columns-3">
          {IMAGES.map((img) => (
            <figure key={img.src} className="mb-4 break-inside-avoid">
              {/* Click to open the full-resolution image in a new tab. */}
              <a
                href={img.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full image: ${img.alt}`}
                className="block overflow-hidden rounded-lg border border-cream-200 bg-cream-100"
              >
                {/* eslint-disable-next-line @next/next/no-img-element --
                    plain <img> lets each mockup keep its natural aspect ratio
                    inside the CSS-columns masonry without hardcoding sizes. */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full transition-transform duration-300 hover:scale-[1.02]"
                />
              </a>
              {img.caption && (
                <figcaption className="mt-1.5 text-xs text-ink-500">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
