import Image from "next/image";
import { ChevronDown } from "lucide-react";
import type { Project, ProjectStatus } from "@/types/project";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProjectPlaceholder } from "@/components/shared/project-placeholder";

const statusLabels: Record<ProjectStatus, string> = {
  production: "Live",
  uat: "In UAT",
  concluded: "Completed",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="overflow-hidden py-0 gap-0">
      {project.image ? (
        <div className="relative aspect-video overflow-hidden bg-card">
          <Image src={project.image} alt={project.name} fill className="object-cover" />
        </div>
      ) : (
        <ProjectPlaceholder project={project} />
      )}

      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold tracking-tight">{project.name}</h3>
          <Badge variant="outline" className="shrink-0 font-mono text-[10px]">
            {statusLabels[project.status]}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>

        <p className="mt-3 text-sm text-pretty">
          <span className="font-medium text-foreground">The problem: </span>
          {project.problem}
        </p>
        <p className="mt-2 text-sm text-pretty text-muted-foreground">{project.description}</p>

        <p className="mt-3 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Role: </span>
          {project.role}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <Badge key={tech} variant="secondary" className="font-mono text-[11px] font-normal">
              {tech}
            </Badge>
          ))}
        </div>

        {project.metrics && project.metrics.length > 0 ? (
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <p className="font-mono text-sm font-semibold text-primary">{m.value}</p>
                <p className="text-xs text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </div>
        ) : null}

        {project.architectureNotes && project.architectureNotes.length > 0 ? (
          <details className="group mt-4 border-t border-border pt-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-medium text-muted-foreground hover:text-foreground">
              Architecture overview
              <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
            </summary>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {project.architectureNotes.map((note) => (
                <li key={note} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </CardContent>
    </Card>
  );
}
