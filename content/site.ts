import type { NavItem, SocialLink } from "@/lib/types";

/**
 * ============================================================
 *  SITE-WIDE CONTENT  —  edit your name, headline & links here
 * ============================================================
 */

export const site = {
  // TODO: replace with your real name.
  name: "Gavin Bond",

  // TODO: short professional headline (shown under your name in the hero).
  headline: "Finance & Data Science B.S. Graduate",

  // TODO: 1–2 sentence intro. Keep it confident and specific.
  intro:
    "I build data-driven products at the intersection of finance and machine learning, turning messy numbers into decisions. Currently seeking startup roles where I can own problems end to end.",

  // TODO: swap for your real photo. Drop the file in /public/images/
  // and update this path. Recommended: a 4:5 (portrait) image, ~800×1000px.
  photo: "/images/headshot.jpg",
  photoAlt: "Portrait of Gavin Bond", // TODO: describe your photo for screen readers

  // Northeastern logo shown in the hero credential row.
  // TODO: drop your PNG in /public/images/ and set the path here. A version
  // with a transparent background (white or gold artwork) reads best on the
  // dark green hero. Update the alt text if needed.
  neuLogo: "/images/nu_husky.png",
  neuLogoAlt: "Northeastern University",

  // Used in <title>, meta tags, and the footer.
  siteName: "Gavin Bond — Portfolio",
  description:
    "Portfolio of Gavin Bond — finance and data science, projects, and writing.",
  // TODO: set to your deployed domain (used for Open Graph / SEO absolute URLs).
  url: "https://example.com",
};

// Social / contact links — used in the hero and footer.
// TODO: replace hrefs with your real profiles.
export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/thegavinbond",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/gbond22", // TODO
    icon: "github",
  },
  {
    label: "Email",
    href: "mailto:gavinbond16@gmail.com", // TODO: confirm the address you want public
    icon: "email",
  },
];

// Top navigation. Anchor links (#projects) scroll within the home page;
// path links (/blog) route to other pages. `todo: true` marks stub sections.
export const navItems: NavItem[] = [
  { label: "Home", href: "/#top" },
  { label: "Projects", href: "/#projects" },
  { label: "Blog", href: "/blog", todo: true  },
  { label: "Photos", href: "/photos", todo: true },
  { label: "Reading", href: "/reading", todo: true },
];
