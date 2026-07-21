"use client";

import { useEffect, useRef, useState } from "react";
import type { Result } from "vega-embed";
import { Spinner } from "./Spinner";

type VegaView = Result["view"];

/**
 * Compute a height scale factor from the current viewport height, bucketed to
 * 0.05 steps so small resizes don't trigger re-renders. Charts are generous
 * (they fill most of the modal) — taller screens get slightly larger charts,
 * shorter screens slightly smaller, so the proportions stay comfortable.
 */
function computeHeightFactor(): number {
  if (typeof window === "undefined") return 0.9;
  const raw = window.innerHeight / 1050;
  const clamped = Math.min(1.1, Math.max(0.8, raw));
  return Math.round(clamped * 20) / 20;
}

/** Recursively scale every numeric `height` in a Vega/Vega-Lite spec. */
function scaleSpecHeights<T>(node: T, factor: number): T {
  if (Array.isArray(node)) {
    node.forEach((n) => scaleSpecHeights(n, factor));
  } else if (node && typeof node === "object") {
    const obj = node as Record<string, unknown>;
    if (typeof obj.height === "number") {
      obj.height = Math.max(140, Math.round(obj.height * factor));
    }
    for (const key of Object.keys(obj)) scaleSpecHeights(obj[key], factor);
  }
  return node;
}

/**
 * Reusable Vega-Lite chart renderer.
 *
 * Fetches a Vega-Lite spec (JSON) from `specUrl` and renders it with
 * vega-embed. `vega-embed` is imported dynamically inside the effect so the
 * (heavy) charting library stays out of the initial client bundle and only
 * loads when a chart actually mounts (i.e. when a project modal opens).
 *
 * Sizing: specs use `width: "container"` (so they track the host width via a
 * ResizeObserver), and their `height` values are scaled to the viewport height
 * so charts fill most of the modal. `maxWidth` caps the host width and centers
 * it, so charts don't stretch into a distorted, over-wide shape on large
 * screens. `heightScale` lets a caller make one chart taller/shorter than the
 * default (e.g. a single-panel chart vs. a stacked pair). Fonts are unified
 * with the site in globals.css (`.vega-embed text`).
 *
 * `view.finalize()` is called on unmount to avoid leaks.
 */
export function VegaChart({
  specUrl,
  ariaLabel,
  className = "",
  maxWidth = 900,
  heightScale = 1,
}: {
  specUrl: string;
  ariaLabel: string;
  className?: string;
  /** Max rendered width in px; the chart is centered within its column. */
  maxWidth?: number;
  /** Multiplier on the viewport-derived height (default 1). */
  heightScale?: number;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<VegaView | null>(null);
  const [heightFactor, setHeightFactor] = useState(computeHeightFactor);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [errorMsg, setErrorMsg] = useState("");

  // Re-scale (and re-embed) only when the viewport height crosses a bucket.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setHeightFactor(computeHeightFactor()), 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let resizeObserver: ResizeObserver | undefined;

    async function render() {
      setStatus("loading");
      setErrorMsg("");
      try {
        // Load the charting lib and the spec in parallel.
        const [{ default: vegaEmbed }, specRes] = await Promise.all([
          import("vega-embed"),
          fetch(specUrl),
        ]);
        if (!specRes.ok) {
          throw new Error(`Could not load chart spec (HTTP ${specRes.status})`);
        }
        const spec = scaleSpecHeights(
          await specRes.json(),
          heightFactor * heightScale,
        );
        if (cancelled || !hostRef.current) return;

        const result: Result = await vegaEmbed(hostRef.current, spec, {
          actions: false,
          renderer: "svg",
        });

        // If the component unmounted mid-embed, clean up immediately.
        if (cancelled) {
          result.view.finalize();
          return;
        }

        viewRef.current = result.view;
        setStatus("ready");

        // Reflow the chart when its container changes width.
        resizeObserver = new ResizeObserver(() => {
          viewRef.current?.resize().runAsync();
        });
        resizeObserver.observe(hostRef.current);
      } catch (err) {
        if (cancelled) return;
        setErrorMsg(err instanceof Error ? err.message : String(err));
        setStatus("error");
      }
    }

    render();

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      viewRef.current?.finalize();
      viewRef.current = null;
    };
  }, [specUrl, heightFactor, heightScale]);

  return (
    <div className={className}>
      {status === "loading" && <Spinner label="Rendering chart…" />}
      {status === "error" && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-700"
        >
          <p className="font-semibold">Chart failed to load.</p>
          <p className="mt-1 text-red-600">{errorMsg}</p>
        </div>
      )}
      {/*
        The host is centered and capped at `maxWidth` so the "container"-sized
        spec measures a sensible width (no stretching on large screens). It's
        hidden (0 height) until ready to avoid a layout jump.
      */}
      <div
        ref={hostRef}
        role="img"
        aria-label={ariaLabel}
        className="mx-auto w-full"
        style={{
          maxWidth,
          ...(status === "ready" ? {} : { height: 0, overflow: "hidden" }),
        }}
      />
    </div>
  );
}
