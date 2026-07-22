import type { Project } from "@/lib/types";

/**
 * ============================================================
 *  PROJECTS  —  add / edit / remove entries in this array only.
 * ============================================================
 *
 * The Projects section is fully data-driven: every card below renders
 * automatically, and the filter tabs (All · Personal · Class) are derived
 * from the `group` field. To add a project, copy a block and fill it in.
 *
 * Fields:
 *   id          unique string (any stable value)
 *   title       card heading
 *   description 1–2 sentences
 *   group       "personal" | "class"
 *   tags        string[]  — tech / topics shown as pills
 *   thumbnail   optional "/images/xyz.png" — the card preview image; replaces
 *               the green default. Omit for the green default.
 *   links       optional [{ label, href }]  — e.g. Live demo / Repo / Video
 *   archived    optional true — hides the project from the site entirely
 *               (kept here but not published). Use for unfinished work.
 *
 * TODO: replace all placeholder copy, tags, thumbnails, and links below.
 */

export const projects: Project[] = [

  // ---------------- Projects (Thumbnail) ----------------
    {
    id: "brandalyze",
    title: "Brandalyze: Social Media Marketing Software",
    description:
      "A demo platform matching brands with creators using engagement and audience-fit signals.",
    group: "class",
    tags: ["LLM", "Data Science", "Marketing"],
    thumbnail: "/images/brandalyze-thumbnail.png",
    archived: false,
    links: [
      // { label: "Live demo", href: "#" },
      // { label: "Repo", href: "#" },
    ],
  },
  {
    id: "smd-mockups",
    title: "Client Website: Suspenseful Mobile Detailing",
    description:
      "Front-end & back-end UI/UX design and website build for business client",
    group: "personal",
    tags: ["UI / UX Design", "HTML/CSS", "Webflow"],
    thumbnail: "/images/smd-thumbnail.png",
    archived: false,
    links: [
      // { label: "Live demo", href: "#" },
    ],
  },
    {
    id: "wealth-distribution-viz",
    title: "Information Visualization: U.S. Wealth Distribution",
    description:
      "Interactive visualizations of wealth inequality in the U.S. over time.",
    group: "class",
    tags: ["Data Viz", "D3 / Charts", "Economics"],
    thumbnail: "/images/wealth-viz.png",
    archived: false,
    links: [
      // { label: "Live demo", href: "#" },
    ],
  },
    {
    id: "bond-lead-gen",
    title: "Business Website: Bond Lead Gen",
    description:
      "An archived landing page for my AI-leveraged cold-outreach lead-gen & website development freelance service, rebuilt as a preserved portfolio exhibit.",
    group: "personal",
    tags: ["Webflow", "Landing Page Design", "Lead Generation"],
    thumbnail: "/images/blg-thumbnail.png",
    archived: false,
    links: [],
  },
    {
    id: "ml2-final",
    title: "Machine Learning 2: Final Project & Poster",
    description:
      "A machine-learning capstone project - model, evaluation, and findings.",
    group: "class",
    tags: ["Machine Learning", "Python", "Modeling"],
    thumbnail: "/images/ml2-thumbnail.png",
    archived: true,
    links: [
      // { label: "Repo", href: "#" },
      // { label: "Report", href: "#" },
    ],
  },
    {
    id: "uiux-designs",
    title: "UI / UX: Adobe Illustrator & Figma Designs",
    description:
      "UI/UX explorations and marketing materials built in Figma.",
    group: "personal",
    tags: ["Figma", "UI/UX", "Design systems"],
    thumbnail: "/images/uiux-thumbnail.png",
    archived: true, // ← unpublished for now; set false / remove to publish
    links: [
      // { label: "View in Figma", href: "#" },
    ],
  },
// ---------------- Projects (TODO) ----------------
  {
    id: "databases-project",
    title: "Databases Project",
    description:
      "A relational schema, queries, and app layer built for a course database project.",
    group: "class",
    tags: ["SQL", "Schema design", "Backend"],
    // thumbnail: "/images/databases.png",
    archived: true, // ← unpublished for now; set false / remove to publish
    links: [
      // { label: "Repo", href: "#" },
    ],
  },
    {
    id: "ecpw-mockups",
    title: "Client Website: East Coast Pressure Wash",
    description:
      "Front-end & back-end UI/UX design and website build for business client",
    group: "personal",
    tags: ["UI / UX Design", "HTML/CSS", "Webflow"],
    // thumbnail: "/images/ecpw-thumbnail.png",
    archived: true,
    links: [
      // { label: "Live demo", href: "#" },
    ],
  },
  {
    id: "portfolio-management",
    title: "Portfolio Management Projects",
    description:
      "Quantitative portfolio construction, optimization, and backtesting work.",
    group: "class",
    tags: ["Finance", "Optimization", "Python"],
    // thumbnail: "/images/portfolio-mgmt.png",
    archived: true, // ← unpublished for now; set false / remove to publish
    links: [],
  },
    {
    id: "is-mockups",
    title: "Client Website: Inner SOULutions",
    description:
      "Front-end & back-end UI/UX design and website build for business client",
    group: "personal",
    tags: ["UI / UX Design", "HTML/CSS", "Webflow"],
    // thumbnail: "/images/ecpw-thumbnail.png",
    archived: true,
    links: [
      // { label: "Live demo", href: "#" },
    ],
  },
  {
    id: "personal-finance",
    title: "Personal Finance Projects",
    description:
      "Tools and models for budgeting, forecasting, and financial planning.",
    group: "class",
    tags: ["Finance", "Modeling", "Analysis"],
    // thumbnail: "/images/personal-finance.png",
    archived: true, // ← unpublished for now; set false / remove to publish
    links: [],
  },
      {
    id: "c13-mockups",
    title: "Client Design: Colgate 13",
    description:
      "Front-end UI/UX design for business client",
    group: "personal",
    tags: ["UI / UX Design", "HTML/CSS", "Webflow"],
    // thumbnail: "/images/ecpw-thumbnail.png",
    archived: true,
    links: [
      // { label: "Live demo", href: "#" },
    ],
  },
];

