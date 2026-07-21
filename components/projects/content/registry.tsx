import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { Spinner } from "@/components/ui/Spinner";

/**
 * Maps a project's `id` (from content/projects.ts) to the component rendered
 * inside its modal. Components are lazily loaded with next/dynamic so heavy
 * content (charts, PDF viewers) is only fetched when a modal actually opens.
 *
 * ── ADDING THE NEXT PROJECT'S DETAIL VIEW ──────────────────────────────────
 *   1. Create a content component in this folder, e.g. BrandalyzeContent.tsx
 *      (mark it "use client" if it uses charts/embeds/hooks).
 *   2. Register it below, keyed by the project's `id`:
 *
 *        "brandalyze": dynamic(
 *          () => import("./BrandalyzeContent").then((m) => m.BrandalyzeContent),
 *          { loading: () => <Spinner label="Loading project…" /> },
 *        ),
 *
 * Projects with no entry here still open the modal — they just show the basic
 * header/tags/links plus a "detailed write-up coming soon" placeholder.
 */
export const projectContent: Record<string, ComponentType> = {
  "wealth-distribution-viz": dynamic(
    () =>
      import("./WealthDisparityContent").then((m) => m.WealthDisparityContent),
    { loading: () => <Spinner label="Loading project…" /> },
  ),

  "smd-mockups": dynamic(
    () =>
      import("./WebsiteMockupsContent").then((m) => m.WebsiteMockupsContent),
    { loading: () => <Spinner label="Loading project…" /> },
  ),

  brandalyze: dynamic(
    () => import("./BrandalyzeContent").then((m) => m.BrandalyzeContent),
    { loading: () => <Spinner label="Loading project…" /> },
  ),

  "bond-lead-gen": dynamic(
    () => import("./BondLeadGenContent").then((m) => m.BondLeadGenContent),
    { loading: () => <Spinner label="Loading project…" /> },
  ),

  // TODO: register additional project content components here.
};

/** Whether a given project id has a registered detail component. */
export function hasProjectContent(id: string): boolean {
  return id in projectContent;
}
