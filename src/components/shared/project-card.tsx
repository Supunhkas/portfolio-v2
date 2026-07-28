import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project, ProjectStatus } from "@/types/project";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProjectPlaceholder } from "@/components/shared/project-placeholder";

const statusLabels: Record<ProjectStatus, string> = {
  production: "Live",
  uat: "In UAT",
  concluded: "Completed",
};

const MAX_VISIBLE_TECH = 4;

export function ProjectCard({ project }: { project: Project }) {
  const visibleTech = project.tech.slice(0, MAX_VISIBLE_TECH);
  const remainingTech = project.tech.length - visibleTech.length;

  return (
    <Card className="h-full overflow-hidden py-0 gap-0">
      {project.image ? (
        <div className="relative aspect-video overflow-hidden bg-card">
          <Image src={project.image} alt={project.name} fill className="object-cover" />
        </div>
      ) : (
        <ProjectPlaceholder project={project} />
      )}

      <CardContent className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold tracking-tight">{project.name}</h3>
          <Badge variant="outline" className="shrink-0 font-mono text-[10px]">
            {statusLabels[project.status]}
          </Badge>
        </div>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <Badge key={tech} variant="secondary" className="font-mono text-[11px] font-normal">
              {tech}
            </Badge>
          ))}
          {remainingTech > 0 ? (
            <Badge variant="secondary" className="font-mono text-[11px] font-normal">
              +{remainingTech}
            </Badge>
          ) : null}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="mt-auto inline-flex items-center gap-1.5 border-t border-border pt-4 text-sm font-medium text-primary hover:underline"
        >
          View details
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}
