import { ChevronDown } from "lucide-react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDateRange } from "@/lib/format-date";

export function Timeline() {
  return (
    <section id="timeline" className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Career Timeline"
        title="Where I've grown as an engineer"
        description="From an intern shipping my first React features to leading greenfield enterprise platforms end-to-end."
      />

      <div className="mt-12">
        {experience.map((entry, index) => (
          <ScrollReveal key={entry.id} delay={index * 0.05}>
            <div className="grid grid-cols-[1.5rem_1fr] gap-4 sm:grid-cols-[2rem_1fr] sm:gap-6">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "relative mt-1.5 flex h-3 w-3 shrink-0 rounded-full",
                    entry.isMilestone ? "bg-primary" : "border-2 border-border bg-background"
                  )}
                >
                  {entry.isMilestone ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
                  ) : null}
                </span>
                {index < experience.length - 1 ? (
                  <span className="mt-1 w-px flex-1 bg-border" />
                ) : null}
              </div>

              <div className={cn("pb-10", index === experience.length - 1 && "pb-0")}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-semibold tracking-tight">
                    {entry.role} <span className="font-normal text-muted-foreground">· {entry.company}</span>
                  </h3>
                  <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">
                    {formatDateRange(entry.startDate, entry.endDate)}
                  </span>
                </div>

                <p className="mt-2 text-sm text-pretty text-muted-foreground">{entry.summary}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {entry.tech.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-mono text-[11px] font-normal">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <details className="group mt-4">
                  <summary className="flex cursor-pointer list-none items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
                    Responsibilities & achievements
                    <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="mt-3 space-y-4">
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {entry.responsibilities.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {entry.achievements.length > 0 ? (
                      <ul className="space-y-1.5 border-t border-border pt-3 text-sm">
                        {entry.achievements.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary-foreground" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </details>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
