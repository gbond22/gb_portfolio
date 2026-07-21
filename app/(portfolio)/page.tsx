import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { projects } from "@/content/projects";

export default function HomePage() {
  // Filter out archived projects here (server-side) so unpublished work is
  // never sent to the browser. Only published projects reach the client.
  const publishedProjects = projects.filter((p) => !p.archived);

  return (
    <>
      <Hero />
      <ProjectsSection projects={publishedProjects} />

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
