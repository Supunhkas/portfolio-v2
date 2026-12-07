import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Diagram } from "@/components/shared/diagram";
import type { DiagramColumn } from "@/types/case-study";

const github = siteConfig.social.find((s) => s.icon === "github");

const moduleMap: DiagramColumn[] = [
  {
    label: "Clients",
    nodes: [
      { title: "Web app", detail: "Next.js, React, Angular", accent: true },
      { title: "Mobile app", detail: "React Native, Expo" },
    ],
  },
  {
    label: "Backend",
    nodes: [
      { title: "NestJS API", detail: "Auth, validation, modules", accent: true },
      { title: "Workers", detail: "Queues, scheduled jobs" },
    ],
  },
  {
    label: "Data",
    nodes: [
      { title: "MongoDB or PostgreSQL", detail: "Models built for the queries", accent: true },
      { title: "Redis", detail: "Cache, queues" },
    ],
  },
];

export function Hero() {
  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 sm:pt-24 lg:pt-32">
      <p className="rise flex items-center gap-2 font-mono text-xs text-muted-foreground" style={{ "--i": 0 } as React.CSSProperties}>
        <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
        {siteConfig.availability.label}
      </p>

      <h1
        className="rise mt-6 max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.05] font-medium tracking-[-0.03em]"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        {siteConfig.tagline}
      </h1>

      <p
        className="rise mt-6 max-w-xl text-lg/8 text-pretty text-muted-foreground"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        I&apos;m Supun, a senior software engineer in Sri Lanka. I take on freelance and select projects, from the API to
        the screen.
      </p>

      <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ "--i": 3 } as React.CSSProperties}>
        <Button asChild size="lg">
          <a href="#contact">
            Start a project
            <ArrowRight aria-hidden="true" strokeWidth={1.5} />
          </a>
        </Button>
        {github ? (
          <Button asChild variant="outline" size="lg">
            <a href={github.url} target="_blank" rel="noopener noreferrer">
              View GitHub
              <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        ) : null}
      </div>

      <div
        className="rise mt-16 rounded-2xl border border-border bg-card/50 p-4 sm:p-6 lg:mt-20 lg:p-8"
        style={{ "--i": 4 } as React.CSSProperties}
      >
        <p className="mb-5 font-mono text-xs text-muted-foreground">How most of my projects are shaped</p>
        <Diagram columns={moduleMap} label="Clients call a NestJS API, which reads and writes the data layer" />
      </div>
    </section>
  );
}
