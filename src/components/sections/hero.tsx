import { ArrowDown, Download } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AvailabilityBadge } from "@/components/shared/availability-badge";
import { SocialLinks } from "@/components/shared/social-links";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="hero-glow pointer-events-none absolute top-[-10%] left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full blur-3xl" />

      <div className="mx-auto flex min-h-[85vh] max-w-4xl flex-col items-center justify-center gap-8 px-4 py-24 text-center sm:px-6">
        <StaggerList className="flex flex-col items-center gap-8">
          <StaggerItem>
            <AvailabilityBadge />
          </StaggerItem>

          <StaggerItem className="flex flex-col items-center gap-4">
            <p className="font-mono text-xs tracking-widest text-primary uppercase">
              {siteConfig.role} · {siteConfig.yearsExperience}+ Years Experience
            </p>
            <h1 className="text-5xl leading-tight font-semibold tracking-tight text-balance sm:text-6xl">
              {siteConfig.name}
            </h1>
            <p className="max-w-2xl text-lg text-balance text-muted-foreground sm:text-xl">
              {siteConfig.tagline}
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="max-w-xl text-sm text-pretty text-muted-foreground sm:text-base">
              {siteConfig.shortStatement}
            </p>
          </StaggerItem>

          <StaggerItem className="flex flex-wrap items-center justify-center gap-2">
            {siteConfig.heroStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="font-mono text-xs font-normal">
                {tech}
              </Badge>
            ))}
          </StaggerItem>

          <StaggerItem className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <a href="#projects">
                View Projects
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.resumeUrl} download>
                Download Resume
                <Download aria-hidden="true" className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <a href="#contact">Contact Me</a>
            </Button>
          </StaggerItem>

          <StaggerItem>
            <SocialLinks />
          </StaggerItem>
        </StaggerList>
      </div>
    </section>
  );
}
