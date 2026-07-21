"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/types";
import { Tag } from "../ui/Tag";

const TRANSITION_MS = 200;
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Generic, reusable project modal shell.
 *
 * Knows nothing about any specific project — it renders a consistent layout
 * (title, tags, close button, a scrollable content area, and an optional links
 * row) and accepts arbitrary React `children` as the content. Different
 * projects supply different content components (see content/registry.tsx).
 *
 * Accessibility: role="dialog" + aria-modal, aria-labelledby → the title,
 * focus moves in on open and returns to the triggering element on close, focus
 * is trapped while open, and Escape / backdrop click close it. Body scroll is
 * locked while open.
 */
export function ProjectModal({
  open,
  project,
  onClose,
  children,
}: {
  open: boolean;
  project: Project | null;
  onClose: () => void;
  children: React.ReactNode;
}) {
  // Two-phase state so we can animate: `mounted` = in the DOM,
  // `visible` = the "shown" CSS classes are applied.
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Drive the mount/animate lifecycle from the `open` prop.
  useEffect(() => {
    if (open) {
      // Remember what to restore focus to when we close.
      triggerRef.current = document.activeElement as HTMLElement | null;
      setMounted(true);
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    setVisible(false);
    const t = setTimeout(() => setMounted(false), TRANSITION_MS);
    return () => clearTimeout(t);
  }, [open]);

  // Lock body scroll while mounted; restore on unmount.
  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mounted]);

  // Move focus into the dialog once it's shown; restore to the trigger on close.
  useEffect(() => {
    if (visible && dialogRef.current) {
      const first = dialogRef.current.querySelector<HTMLElement>(FOCUSABLE);
      (first ?? dialogRef.current).focus();
    }
    if (!visible && triggerRef.current) {
      triggerRef.current.focus?.();
    }
  }, [visible]);

  // Escape to close + focus trap on Tab.
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const nodes = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (nodes.length === 0) {
        e.preventDefault();
        dialogRef.current.focus();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  if (!mounted || !project) return null;

  const links = project.links?.filter(Boolean) ?? [];

  return (
    <div
      // Outer overlay = backdrop + centering. Clicking the padding (not the
      // panel) closes the modal.
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-forest-800/70 p-4 backdrop-blur-sm transition-opacity duration-200 max-sm:p-0 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className={`flex h-[90vh] w-[90vw] max-w-[1200px] flex-col overflow-hidden rounded-2xl bg-cream shadow-2xl outline-none transition-all duration-200 max-sm:h-[100dvh] max-sm:w-full max-sm:rounded-none ${
          visible ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        {/* Sticky header */}
        <header className="flex items-start justify-between gap-4 border-b border-cream-200 bg-cream-100 px-6 py-4 sm:px-8">
          <div className="min-w-0">
            <h2
              id="project-modal-title"
              className="font-serif text-2xl font-semibold text-forest sm:text-3xl"
            >
              {project.title}
            </h2>
            {project.tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="shrink-0 rounded-full p-2 text-forest-600 transition-colors hover:bg-cream-200 hover:text-forest"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        {/* Scrollable content area — never clipped, so embedded controls
            (e.g. Vega's dropdown) stay usable. */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {children}
        </div>

        {/* Optional links row */}
        {links.length > 0 && (
          <footer className="flex flex-wrap gap-4 border-t border-cream-200 bg-cream-100 px-6 py-4 sm:px-8">
            {links.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-brass-600 hover:underline"
              >
                {link.label} →
              </a>
            ))}
          </footer>
        )}
      </div>
    </div>
  );
}
