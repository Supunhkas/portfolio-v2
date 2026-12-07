import { experience } from "@/data/experience";
import { formatDateRange } from "@/lib/format-date";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading route="/experience" title="Where I have worked" />

      <ol className="mt-14 border-b border-border">
        {experience.map((entry) => (
          <li key={entry.id}>
            <ScrollReveal>
              <div className="grid gap-x-12 gap-y-3 border-t border-border py-8 md:grid-cols-[14rem_1fr]">
                <p className="font-mono text-sm text-muted-foreground">
                  <time dateTime={entry.startDate}>{formatDateRange(entry.startDate, entry.endDate)}</time>
                </p>
                <div>
                  <h3 className="text-lg font-medium tracking-tight">
                    {entry.role}
                    <span className="font-normal text-muted-foreground"> · {entry.company}</span>
                  </h3>
                  {entry.summary ? (
                    <p className="mt-3 max-w-2xl text-[15px]/7 text-pretty text-muted-foreground">{entry.summary}</p>
                  ) : null}
                  {entry.tech ? (
                    <p className="mt-4 font-mono text-xs text-muted-foreground">{entry.tech.join(" · ")}</p>
                  ) : null}
                </div>
              </div>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
