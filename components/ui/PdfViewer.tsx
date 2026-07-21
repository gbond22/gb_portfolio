"use client";

import { useState } from "react";
import { Spinner } from "./Spinner";

/**
 * Inline PDF viewer using the browser's native PDF renderer via <iframe>.
 * Chosen over react-pdf: no pdf.js worker setup, reliable in the App Router,
 * and zero extra dependencies. A spinner overlays until the iframe loads, and
 * Open / Download buttons are provided above for browsers that block inline
 * PDFs (or when the user just wants the file).
 */
export function PdfViewer({
  src,
  title,
  className = "",
  extraActions,
}: {
  src: string;
  title: string;
  className?: string;
  /** Extra buttons rendered alongside Open / Download (e.g. a ZIP download). */
  extraActions?: React.ReactNode;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={className}>
      <div className="mb-3 flex flex-wrap gap-3">
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
        >
          Open in new tab ↗
        </a>
        <a
          href={src}
          download
          className="inline-flex items-center rounded-full border border-forest px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
        >
          Download PDF ↓
        </a>
        {extraActions}
      </div>

      <div className="relative w-full overflow-hidden rounded-lg border border-cream-200 bg-cream-100">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-cream-100">
            <Spinner label="Loading PDF…" />
          </div>
        )}
        <iframe
          src={`${src}#view=FitH`}
          title={title}
          onLoad={() => setLoaded(true)}
          className="h-[75vh] max-h-[900px] w-full"
        />
      </div>
      <p className="mt-2 text-xs text-ink-500">
        If the PDF doesn’t display, use “Open in new tab” above.
      </p>
    </div>
  );
}
