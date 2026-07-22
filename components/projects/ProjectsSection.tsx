"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectGroup } from "@/lib/types";
import { Section } from "../ui/Section";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { projectContent } from "./content/registry";

/**
 * Resolves the content rendered inside a project's modal. If the project has a
 * registered content component (content/registry.tsx), it's rendered here;
 * otherwise a graceful placeholder is shown.
 */
function ProjectModalBody({ project }: { project: Project }) {
  const Content = projectContent[project.id];
  if (Content) return <Content />;
  return (
    <div className="space-y-4">
      <p className="text-base leading-relaxed text-ink">{project.description}</p>
      {/* TODO: build a detailed content component for this project and register
          it in content/registry.tsx (keyed by "{project.id}"). */}
      <p className="rounded-lg border border-dashed border-brass/50 bg-cream-100 p-4 text-sm text-ink-500">
        A detailed write-up for this project is coming soon.
      </p>
    </div>
  );
}

type Filter = "all" | ProjectGroup;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "personal", label: "Personal" },
  { key: "class", label: "Class" },
];

/**
 * Projects section with filter tabs (All · Personal · Class).
 * Data-driven: renders whatever is in content/projects.ts.
 */
const DEFAULT_VISIBLE = 6;

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);
  const [expanded, setExpanded] = useState(false);

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.group === filter),
    [filter, projects],
  );

  // Collapse back to the default count whenever the filter changes.
  const selectFilter = (key: Filter) => {
    setFilter(key);
    setExpanded(false);
  };

  const shown = expanded ? visible : visible.slice(0, DEFAULT_VISIBLE);
  const hiddenCount = visible.length - shown.length;

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects"
      intro="A mix of personal explorations and coursework. Use the filters to narrow by type."
    >
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Filter projects"
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              role="tab"
              aria-selected={active}
              onClick={() => selectFilter(f.key)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-forest bg-forest text-cream"
                  : "border-cream-200 bg-cream-100 text-forest-600 hover:border-brass/60"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setActive} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="text-ink-500">No projects in this category yet.</p>
      )}

      {/* View more / show less */}
      {visible.length > DEFAULT_VISIBLE && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="rounded-full border border-forest bg-forest px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
          >
            {expanded ? "Show less" : `View more (${hiddenCount})`}
          </button>
        </div>
      )}

      {/* Generic modal, driven by the selected project. Content is resolved
          from the registry (data-driven — see content/registry.tsx). */}
      <ProjectModal
        open={active !== null}
        project={active}
        onClose={() => setActive(null)}
      >
        {active && <ProjectModalBody project={active} />}
      </ProjectModal>
    </Section>
  );
}
