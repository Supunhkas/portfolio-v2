import { services } from "@/data/services";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        route="/services"
        title="Backend first, then everything that talks to it"
        description="From one API to a set of services, with the web and mobile apps built on top."
      />

      <div className="mt-14 grid gap-4 lg:grid-cols-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <ScrollReveal key={service.id} delay={Math.min(index, 3) * 0.05} className={cn("flex", service.span)}>
              <article className="flex w-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors duration-150 hover:border-foreground/25 sm:p-8">
                <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
                  <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 text-xl font-medium tracking-tight">{service.title}</h3>
                <p className="mt-3 max-w-prose text-[15px]/7 text-pretty text-muted-foreground">{service.description}</p>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
