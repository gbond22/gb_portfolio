// Shared content types. These describe the shape of the data you edit in
// `content/`. Keeping them here means the editor autocompletes fields and
// warns you if a project/post is missing something.

export type ProjectGroup = "personal" | "class";

export interface ProjectLink {
  /** Button label, e.g. "Live demo", "Repo", "Video" */
  label: string;
  href: string;
}

export interface Project {
  /** Stable unique id (used as React key) */
  id: string;
  title: string;
  description: string;
  group: ProjectGroup;
  /** Tech / topic tags rendered as pills */
  tags: string[];
  /**
   * Card preview image path under /public (e.g. "/images/brandalyze.png").
   * Replaces the default green placeholder. Leave undefined for the green
   * default. (For a non-image preview element, see
   * components/projects/content/previewRegistry.tsx.)
   */
  thumbnail?: string;
  /** Optional external links (demo / repo / video). Omit or leave [] for none. */
  links?: ProjectLink[];
  /**
   * When true, the project is treated as unpublished: it is filtered out
   * server-side and never appears on the site (nor is its data sent to the
   * browser). Use this to keep unfinished projects in the file without
   * showing them. Defaults to false/undefined (published).
   */
  archived?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  /** icon key handled in components/ui/IconLink.tsx */
  icon: "linkedin" | "github" | "email";
}

export interface NavItem {
  label: string;
  href: string;
  /** Marks stubbed sections so the nav can render a "soon" hint if desired */
  todo?: boolean;
}

export interface PostMeta {
  slug: string;
  title: string;
  date: string; // ISO string, e.g. "2026-07-16"
  excerpt: string;
  /** Optional tags for the post */
  tags?: string[];
}
