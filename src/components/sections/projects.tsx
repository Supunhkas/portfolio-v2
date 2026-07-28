import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/shared/project-card";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Systems I've designed and shipped"
        description="Enterprise platforms, ERP integrations, mobile apps, and a solo-built trading system — each owned end-to-end, from architecture to production."
      />

      <StaggerList className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <StaggerItem key={project.slug} className="h-full">
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
