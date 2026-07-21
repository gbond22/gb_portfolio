"use client";

import Link from "next/link";
import { ArrowRight, GitBranch, Download } from "lucide-react";
import { SlideViewer } from "@/components/SlideViewer";
import { PdfViewer } from "@/components/ui/PdfViewer";

// ── Assets under public/projects/brandalyze/ ────────────────────────────────
const SLIDE_COUNT = 8; // slides/slide-1..8.jpg  (the presentation deck)
const ERD = "/projects/brandalyze/vpg-erd.png";
const ARCH = "/projects/brandalyze/vpg-arch.png";
const PRESENTATION_PDF = "/projects/brandalyze/vpg-pres.pdf"; // slide deck (PDF)
const SPEC_PDF = "/projects/brandalyze/vpg-spec.pdf"; // spec sheet
const REPO_URL = "https://github.com/gbond22/MKTG4604-VPG";

function ContentHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">
      {children}
    </h3>
  );
}

/** Filled (primary) or outline (secondary) pill action, portfolio theme. */
function ActionButton({
  href,
  children,
  variant = "outline",
  download = false,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "filled" | "outline";
  download?: boolean;
  external?: boolean;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors";
  const styles =
    variant === "filled"
      ? "bg-forest text-cream hover:bg-forest-600"
      : "border border-forest text-forest hover:bg-forest hover:text-cream";
  return (
    <a
      href={href}
      {...(download ? { download: true } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${styles}`}
    >
      {children}
    </a>
  );
}

/** A labeled, click-to-enlarge diagram image with a download link. */
function DiagramCard({
  label,
  src,
  alt,
}: {
  label: string;
  src: string;
  alt: string;
}) {
  return (
    <figure className="flex flex-col rounded-xl border border-cream-200 bg-cream-100 p-4">
      <figcaption className="mb-3 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-forest">{label}</span>
        <a
          href={src}
          download
          className="inline-flex items-center gap-1 text-xs font-semibold text-brass-600 hover:underline"
        >
          <Download className="size-3.5" aria-hidden /> Download
        </a>
      </figcaption>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full-size: ${label}`}
        className="block overflow-hidden rounded-lg border border-cream-200 bg-white"
      >
        {/* eslint-disable-next-line @next/next/no-img-element --
            plain <img> keeps the diagram's native aspect ratio; click to enlarge. */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-auto w-full transition-transform duration-300 hover:scale-[1.02]"
        />
      </a>
    </figure>
  );
}

/**
 * Modal content for the Brandalyze project card. Explains the AI vs.
 * deterministic distinction, links to the live embedded tool and repo, and
 * maps the supporting materials: presentation, report, and diagrams.
 */
export function BrandalyzeContent() {
  return (
    <div className="space-y-10">
      {/* Intro + primary actions */}
      <section className="space-y-3">
        <p className="max-w-3xl text-sm leading-relaxed text-ink">
          Brandalyze is a creator brand-deal evaluator. The full product uses a
          local LLM (Ollama) to parse a pasted, free-text sponsorship offer into
          structured fields and to write plain-English explanations. Crucially,
          the AI never assigns the score — a{" "}
          <strong>deterministic scoring engine</strong> produces the decision,
          the 1–100 composite, the fair-market range, risk flags, and
          negotiation points.
        </p>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-500">
          The version embedded here is fully client-side and runs{" "}
          <strong>only that deterministic engine</strong> — identical scoring
          logic to the original — with a structured input form in place of the
          AI text-parsing step. No backend, no database, no LLM.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/projects/brandalyze"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
          >
            Open the live tool
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-forest px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
          >
            <GitBranch className="size-4" aria-hidden />
            GitHub repo
          </a>
        </div>
      </section>

      {/* 1 — Presentation */}
      <section className="space-y-4">
        <ContentHeading>Presentation</ContentHeading>
        <SlideViewer totalSlides={SLIDE_COUNT} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-ink-500">
            Use ← / → or the controls to navigate; expand for fullscreen.
          </p>
          <ActionButton href={PRESENTATION_PDF} download>
            <Download className="size-4" aria-hidden /> Download deck (PDF)
          </ActionButton>
        </div>
      </section>

      {/* 2 — Spec sheet (inline viewer, matching the data-viz project) */}
      <section className="space-y-4">
        <ContentHeading>Spec sheet</ContentHeading>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-500">
          The product and technical specification for Brandalyze.
        </p>
        <PdfViewer src={SPEC_PDF} title="Brandalyze spec sheet (PDF)" />
      </section>

      {/* 3 — Diagrams */}
      <section className="space-y-4">
        <ContentHeading>Diagrams</ContentHeading>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <DiagramCard
            label="Database schema (ERD)"
            src={ERD}
            alt="Brandalyze entity-relationship diagram"
          />
          <DiagramCard
            label="System architecture"
            src={ARCH}
            alt="Brandalyze system architecture diagram"
          />
        </div>
      </section>
    </div>
  );
}
