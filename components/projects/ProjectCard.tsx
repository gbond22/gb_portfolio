"use client";

import Image from "next/image";
import type { Project } from "@/lib/types";
import { Tag } from "../ui/Tag";
import { projectPreview } from "./content/previewRegistry";

/**
 * A single project card. Clicking (or pressing Enter/Space on) the card opens
 * the project modal via `onOpen`. Inner links stop propagation so they don't
 * also trigger the modal.
 *
 * Rendered as a div with role="button" (rather than a <button>) because it
 * contains anchor elements, which a <button> may not legally nest.
 */
export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const open = () => onOpen(project);
  // Preview priority: custom element > thumbnail image > green default.
  const CustomPreview = projectPreview[project.id];

  // Archived projects are shown but inert — a "Coming soon" exhibit-in-waiting.
  const comingSoon = !!project.archived;

  // Small, on-theme badge distinguishing the two groups:
  // Personal = brass/gold, Class = forest green.
  const badge =
    project.group === "personal"
      ? { label: "Personal", className: "bg-brass text-forest-800" }
      : { label: "Class", className: "bg-forest text-cream" };

  // Interactive props only when the project is live (not coming soon).
  const interactive = comingSoon
    ? {}
    : {
        role: "button",
        tabIndex: 0,
        "aria-haspopup": "dialog" as const,
        "aria-label": `View details for ${project.title}`,
        onClick: open,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        },
      };

  return (
    <article
      {...interactive}
      aria-label={comingSoon ? `${project.title} — coming soon` : undefined}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-cream-200 bg-cream-100 text-left transition-all ${
        comingSoon
          ? "cursor-default"
          : "cursor-pointer hover:-translate-y-1 hover:border-brass/60 hover:shadow-lg"
      }`}
    >
      {/* "Coming soon" haze over the whole card for archived projects */}
      {comingSoon && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/65 backdrop-blur-[1px]">
          <span className="rounded-full bg-cream/80 px-4 py-1.5 font-serif text-lg font-semibold tracking-wide text-forest shadow-sm ring-1 ring-forest/15">
            Coming soon
          </span>
        </div>
      )}

      {/* Preview: custom element → thumbnail image → green default */}
      <div className="relative aspect-[16/10] overflow-hidden bg-forest-600">
        {/* Group badge (Personal = brass, Class = forest) */}
        <span
          className={`absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide shadow-sm ring-1 ring-black/5 ${badge.className}`}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
          {badge.label}
        </span>
        {CustomPreview ? (
          <CustomPreview />
        ) : project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={`${project.title} thumbnail`}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          // Default green placeholder — set `thumbnail` in content/projects.ts
          // (or register a custom preview) to replace this.
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-forest to-forest-600">
            <span className="font-serif text-2xl text-brass-300/70">
              {project.title.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-semibold text-forest">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
          {project.description}
        </p>

        {project.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-cream-200 pt-4">
          {/* Inner links: stopPropagation so they open the link, not the modal. */}
          <div className="flex flex-wrap gap-4">
            {project.links?.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-sm font-semibold text-brass-600 hover:underline"
              >
                {link.label} →
              </a>
            ))}
          </div>
          {!comingSoon && (
            <span
              aria-hidden="true"
              className="ml-auto shrink-0 text-sm font-semibold text-forest-600 transition-colors group-hover:text-brass-600"
            >
              View details →
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
