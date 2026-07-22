import { ArrowDown, Download } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { AvailabilityBadge } from "@/components/shared/availability-badge";
import { SocialLinks } from "@/components/shared/social-links";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { HeroSchematic } from "@/components/sections/hero-schematic";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="hero-schematic-frame pointer-events-none -z-10" aria-hidden="true" />
      <span className="hero-corner hero-corner--tl" aria-hidden="true" />
      <span className="hero-corner hero-corner--tr" aria-hidden="true" />
      <span className="hero-corner hero-corner--bl" aria-hidden="true" />
      <span className="hero-corner hero-corner--br" aria-hidden="true" />

      <div className="mx-auto flex min-h-[85vh] max-w-5xl flex-col items-center justify-center gap-10 px-4 py-24 sm:px-6">
        <ScrollReveal>
          <AvailabilityBadge />
        </ScrollReveal>

        <HeroSchematic />

        <StaggerList className="flex flex-col items-center gap-6">
          <StaggerItem>
            <p className="max-w-2xl text-lg text-balance text-muted-foreground sm:text-xl">
              {siteConfig.tagline}
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="max-w-xl text-sm text-pretty text-muted-foreground sm:text-base">
              {siteConfig.shortStatement}
            </p>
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
