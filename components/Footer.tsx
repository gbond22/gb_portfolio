import { Container } from "./ui/Container";
import { IconLink } from "./ui/IconLink";
import { site, socialLinks } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-forest-700 bg-forest-800 text-cream">
      <Container className="flex flex-col items-center gap-6 py-12 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-serif text-lg font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-cream/70">{site.headline}</p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <IconLink key={link.label} link={link} />
          ))}
        </div>
      </Container>

      <div className="border-t border-forest-700">
        <Container className="py-4">
          <p className="text-center text-xs text-cream/60">
            © {/* TODO: this year is static; update or automate as you like */}
            2026 {site.name}. Built with Next.js & Tailwind CSS.
          </p>
        </Container>
      </div>
    </footer>
  );
}
