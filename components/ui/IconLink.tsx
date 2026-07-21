import type { SocialLink } from "@/lib/types";

// Inline SVG icons (no icon-library dependency). Add new keys here and to the
// SocialLink["icon"] union in lib/types.ts if you add more networks.
const icons: Record<SocialLink["icon"], React.ReactNode> = {
  linkedin: (
    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.78v2.2h.07c.67-1.2 2.3-2.46 4.73-2.46 5.06 0 6 3.32 6 7.64V24h-5v-6.77c0-1.61-.03-3.69-2.25-3.69-2.25 0-2.6 1.76-2.6 3.57V24h-5V8z" />
  ),
  github: (
    <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.4.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" />
  ),
  email: (
    <path d="M1.5 4h21A1.5 1.5 0 0 1 24 5.5v13A1.5 1.5 0 0 1 22.5 20h-21A1.5 1.5 0 0 1 0 18.5v-13A1.5 1.5 0 0 1 1.5 4zm10.5 8.4L2.3 6.1v12.4h19.4V6.1L12 12.4zm0-2L21.4 6H2.6L12 10.4z" />
  ),
};

/** A social/contact link rendered as an accessible icon button. */
export function IconLink({ link }: { link: SocialLink }) {
  const isEmail = link.icon === "email";
  return (
    <a
      href={link.href}
      aria-label={link.label}
      title={link.label}
      {...(!isEmail && { target: "_blank", rel: "noopener noreferrer" })}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-200 bg-cream-100 text-forest-600 transition-colors hover:border-brass hover:text-brass-600"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        {icons[link.icon]}
      </svg>
    </a>
  );
}
