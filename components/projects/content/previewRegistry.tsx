import type { ReactNode } from "react";

/**
 * OPTIONAL custom card previews, keyed by project.id.
 *
 * Card preview priority:
 *   1. custom preview registered here  (a React element — e.g. a live mini
 *      visual, an embed, a styled graphic)
 *   2. `thumbnail` image set in content/projects.ts
 *   3. the default green placeholder graphic
 *
 * For a plain image, DON'T use this file — just set `thumbnail` in
 * content/projects.ts. Use this only when you want a non-image element.
 * Keep previews lightweight: they render in the projects grid, not the modal.
 *
 * The element should fill its box (h-full w-full) — the card provides a
 * 16:10 frame with overflow hidden.
 *
 * Example:
 *   "wealth-distribution-viz": () => (
 *     <div className="flex h-full w-full items-center justify-center bg-forest">
 *       <span className="font-serif text-brass">📈 live preview</span>
 *     </div>
 *   ),
 */
export const projectPreview: Record<string, () => ReactNode> = {
  // TODO: add custom (non-image) card previews here if desired.
};
