"use client";

import { VegaChart } from "@/components/ui/VegaChart";
import { PdfViewer } from "@/components/ui/PdfViewer";

// Asset paths (files live in public/projects/wealth-disparity/).
const WHITE_HAT = "/projects/wealth-disparity/white_hat.vl.json";
const BLACK_HAT = "/projects/wealth-disparity/black_hat.vl.json";
const REPORT_PDF = "/projects/wealth-disparity/report.pdf";
// TODO: replace with your full project archive (notebooks, dataset, specs, report).
const PROJECT_ZIP = "/projects/wealth-disparity/wealth-disparity-project.zip";

/** Section heading used throughout the modal content. */
function ContentHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">
      {children}
    </h3>
  );
}

/** The persistent "this is misleading" warning banner for the black-hat chart. */
function BlackHatWarning({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-lg border-2 border-amber-500 bg-amber-100 text-amber-900 shadow-sm ${
        compact ? "p-3 text-xs" : "p-4 text-sm"
      }`}
    >
      <span aria-hidden="true" className={compact ? "text-base" : "text-xl"}>
        ⚠
      </span>
      <p className="font-medium leading-relaxed">
        <span className="font-bold uppercase tracking-wide">
          This chart is intentionally misleading
        </span>{" "}
        — created as an ethics exercise to demonstrate manipulation techniques.
        It uses a cherry-picked 2010 start date, undisclosed interpolated data
        points, and a cumulative-growth framing to falsely suggest the poorest
        Americans are thriving. See the report for the full breakdown.
      </p>
    </div>
  );
}

/**
 * Content for the "Wealth Distribution Visualization" project card.
 * Rendered inside the generic <ProjectModal /> via content/registry.tsx.
 */
export function WealthDisparityContent() {
  return (
    <div className="space-y-8">
      {/* 1 — Intro blurb (kept tight so the first chart sits high) */}
      <section>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-500">
          A DS4200 data-visualization project on U.S. wealth disparity, built
          from the Federal Reserve’s Survey of Consumer Finances (1989–2022),
          studying how the <em>same</em> real data can be framed honestly (a
          “white hat” visualization) or manipulatively (a “black hat” one); a
          hands-on exploration of visualization ethics.
        </p>
      </section>

      {/* 2 — White hat */}
      <section className="space-y-3">
        <ContentHeading>White Hat: Honest Visualization</ContentHeading>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-500">
          Median net worth per household by wealth group. Use the{" "}
          <strong>“Select Group”</strong> dropdown below the overview to isolate
          a single group on a rescaled axis with a linear growth-trend line; hover
          any point for exact values.
        </p>
        <VegaChart
          specUrl={WHITE_HAT}
          ariaLabel="White hat chart: U.S. household median net worth by wealth percentile group, 1989 to 2022"
        />
      </section>

      {/* 3 — Black hat */}
      <section className="space-y-3">
        <ContentHeading>Black Hat: Deceptive Visualization</ContentHeading>
        {/* Sticky so the warning stays pinned above the chart while the
            black-hat section is scrolled through — it never scrolls away
            with the chart. */}
        <div className="sticky top-0 z-10 -mx-1 bg-cream/95 py-2 backdrop-blur">
          <BlackHatWarning />
        </div>
        <VegaChart
          specUrl={BLACK_HAT}
          heightScale={1.25}
          ariaLabel="Black hat chart: intentionally misleading cumulative growth since 2010 by wealth group"
        />
      </section>

      {/* 4 — Report */}
      <section className="space-y-4">
        <ContentHeading>Full Write-Up</ContentHeading>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-500">
          The complete report covers the dataset, design rationale for both
          visualizations, the specific manipulation techniques used, and a final
          reflection.
        </p>
        <PdfViewer
          src={REPORT_PDF}
          title="Wealth Disparity project report (PDF)"
          extraActions={
            <a
              href={PROJECT_ZIP}
              download
              className="inline-flex items-center rounded-full border border-forest px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              Download project ZIP ↓
            </a>
          }
        />
      </section>
    </div>
  );
}
