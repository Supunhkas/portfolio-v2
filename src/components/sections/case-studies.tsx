import { caseStudies } from "@/data/case-studies";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Diagram } from "@/components/shared/diagram";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-2 text-[15px]/7 text-pretty text-foreground/90">{children}</dd>
    </div>
  );
}

export function CaseStudies() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        route="/work"
        title="Selected work"
        description="Client names are left out on purpose. Each project is described by what it does and how it is built."
      />

      <div className="mt-14 space-y-6">
        {caseStudies.map((study) => (
          <ScrollReveal key={study.id}>
            <article
              aria-labelledby={`${study.id}-title`}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:p-10"
            >
              <p className="font-mono text-xs text-muted-foreground">{study.kind}</p>
              <h3 id={`${study.id}-title`} className="mt-3 max-w-2xl text-2xl font-medium tracking-tight sm:text-3xl">
                {study.title}
              </h3>

              <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
                <dl className="space-y-8">
                  <Field label="Problem">{study.problem}</Field>
                  <Field label="My role">{study.role}</Field>
                </dl>
                <div className="rounded-xl border border-border bg-background p-4 sm:p-6">
                  <Diagram columns={study.diagram} label={`Architecture of ${study.title}`} />
                </div>
              </div>

              <dl className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-2 md:gap-12">
                <Field label="Key decision">{study.decision}</Field>
                <Field label="Result">{study.result}</Field>
              </dl>

              <p className="mt-8 font-mono text-xs text-muted-foreground">{study.stack.join(" · ")}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
