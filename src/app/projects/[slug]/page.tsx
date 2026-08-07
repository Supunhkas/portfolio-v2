import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import type { ProjectStatus } from "@/types/project";
import { siteConfig } from "@/data/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectPlaceholder } from "@/components/shared/project-placeholder";
import { GithubIcon } from "@/components/shared/brand-icons";

const statusLabels: Record<ProjectStatus, string> = {
  production: "Live",
  uat: "In UAT",
  concluded: "Completed",
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `${siteConfig.domain}/projects/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.tagline,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to projects
      </Link>

      <div className="mt-6 overflow-hidden rounded-xl">
        {project.image ? (
          <div className="relative aspect-video overflow-hidden bg-card">
            <Image src={project.image} alt={project.name} fill priority className="object-cover" />
          </div>
        ) : (
          <ProjectPlaceholder project={project} variant="cover" />
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="font-mono text-[10px]">
              {statusLabels[project.status]}
            </Badge>
            {project.timeframe ? (
              <span className="font-mono text-xs text-muted-foreground">{project.timeframe}</span>
            ) : null}
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{project.name}</h1>
          <p className="mt-2 text-lg text-pretty text-muted-foreground">{project.tagline}</p>
        </div>

        {project.links.liveUrl || project.links.repoUrl ? (
          <div className="flex shrink-0 gap-2">
            {project.links.liveUrl ? (
              <Button asChild size="sm">
                <a href={project.links.liveUrl} target="_blank" rel="noreferrer">
                  Live site
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </Button>
            ) : null}
            {project.links.repoUrl ? (
              <Button asChild variant="outline" size="sm">
                <a href={project.links.repoUrl} target="_blank" rel="noreferrer">
                  <GithubIcon className="h-3.5 w-3.5" />
                  Source
                </a>
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="mt-10 grid gap-10 sm:grid-cols-3">
        <div className="space-y-6 sm:col-span-2">
          <section>
            <h2 className="font-mono text-xs tracking-widest text-primary uppercase">The problem</h2>
            <p className="mt-2 text-pretty">{project.problem}</p>
          </section>

          <section>
            <h2 className="font-mono text-xs tracking-widest text-primary uppercase">What I built</h2>
            <p className="mt-2 text-pretty text-muted-foreground">{project.description}</p>
          </section>

          {project.architectureNotes && project.architectureNotes.length > 0 ? (
            <section>
              <h2 className="font-mono text-xs tracking-widest text-primary uppercase">
                Architecture overview
              </h2>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                {project.architectureNotes.map((note) => (
                  <li key={note} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span className="text-pretty">{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="font-mono text-xs tracking-widest text-primary uppercase">Role</h2>
            <p className="mt-2 text-sm text-pretty text-muted-foreground">{project.role}</p>
          </section>

          <section>
            <h2 className="font-mono text-xs tracking-widest text-primary uppercase">Tech</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <Badge key={tech} variant="secondary" className="font-mono text-[11px] font-normal">
                  {tech}
                </Badge>
              ))}
            </div>
          </section>

          {project.metrics && project.metrics.length > 0 ? (
            <section className="border-t border-border pt-6">
              <h2 className="font-mono text-xs tracking-widest text-primary uppercase">Outcomes</h2>
              <div className="mt-3 grid grid-cols-2 gap-4">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-mono text-lg font-semibold text-primary">{m.value}</p>
                    <p className="text-xs text-muted-foreground">{m.label}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </article>
  );
}
