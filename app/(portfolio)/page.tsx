import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* All projects are shown; `archived` ones render as inert "Coming soon"
          cards (see ProjectCard). */}
      <ProjectsSection projects={projects} />

      {/*
        ── FUTURE HOME SECTIONS ──────────────────────────────────────────
        Add more sections here as you grow the site (e.g. About, Experience,
        Contact). Each should be a component in components/ that reads its
        content from a file in content/. Example:

            <AboutSection />
            <ExperienceSection experience={experience} />
      */}
    </>
  );
}
