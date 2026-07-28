import { ArrowDown, Download } from "lucide-react";
import { siteConfig } from "@/data/site";
import { achievements } from "@/data/achievements";
import { Button } from "@/components/ui/button";
import { AvailabilityBadge } from "@/components/shared/availability-badge";
import { SocialLinks } from "@/components/shared/social-links";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";
import { HeroCursorGlow } from "@/components/sections/hero-cursor-glow";

const apiLatency = achievements.find((a) => a.id === "api-latency");
const approvalTime = achievements.find((a) => a.id === "citrus-approval");

const proofStats = [
  { value: `${siteConfig.yearsExperience}+`, label: "Years Experience" },
  { value: apiLatency?.metric ?? "<300ms", label: "API Response Time" },
  { value: approvalTime?.metric ?? "-60%", label: "Process Time Cut" },
];

// The eyebrow line already shows the role — avoid repeating it in the big
// headline by only displaying whatever comes after the role in the tagline.
const headlineRemainder = siteConfig.tagline.startsWith(siteConfig.role)
  ? siteConfig.tagline.slice(siteConfig.role.length).trim()
  : siteConfig.tagline;
const heroHeadline = headlineRemainder.charAt(0).toUpperCase() + headlineRemainder.slice(1);

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="hero-texture pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <HeroCursorGlow />

      <div className="mx-auto flex min-h-[85vh] max-w-3xl flex-col items-center justify-center gap-8 px-4 py-24 text-center sm:px-6">
        <StaggerList className="flex flex-col items-center gap-8">
          <StaggerItem className="flex flex-col items-center gap-4">
            <AvailabilityBadge />
            <p className="font-mono text-xs tracking-widest text-primary uppercase">
              {siteConfig.role} · {siteConfig.yearsExperience}+ Years Experience
            </p>
            <h1 className="font-mono text-sm font-medium tracking-[0.2em] text-muted-foreground uppercase">
              {siteConfig.name}
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="text-[clamp(2rem,5.5vw,3.75rem)] leading-[1.05] font-semibold tracking-tight text-balance">
              {heroHeadline}
            </p>
          </StaggerItem>

          <StaggerItem className="flex items-center justify-center gap-8 sm:gap-12">
            {proofStats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="text-2xl font-semibold tracking-tight sm:text-3xl">{stat.value}</span>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                  {stat.label}
                </span>
              </div>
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
