"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Download, Terminal } from "lucide-react";
import { siteConfig } from "@/data/site";
import { achievements } from "@/data/achievements";
import { Button } from "@/components/ui/button";
import { AvailabilityBadge } from "@/components/shared/availability-badge";
import { SocialLinks } from "@/components/shared/social-links";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";
import { HeroCursorGlow } from "@/components/sections/hero-cursor-glow";

const apiLatency = achievements.find((a) => a.id === "api-latency");
const approvalTime = achievements.find((a) => a.id === "citrus-approval");

// The eyebrow line already shows the role — avoid repeating it in the
// headline by only displaying whatever comes after the role in the tagline.
const headlineRemainder = siteConfig.tagline.startsWith(siteConfig.role)
  ? siteConfig.tagline.slice(siteConfig.role.length).trim()
  : siteConfig.tagline;
const heroHeadline =
  headlineRemainder.charAt(0).toUpperCase() + headlineRemainder.slice(1);

type BootLine = { text: string; isCommand?: boolean };

const bootLines: BootLine[] = [
  { text: "whoami", isCommand: true },
  {
    text: `${siteConfig.name.toLowerCase()} — ${siteConfig.role.toLowerCase()}`,
  },
  { text: "cat achievements.log", isCommand: true },
  { text: `${siteConfig.yearsExperience}+ yrs shipping production systems` },
  { text: `${apiLatency?.metric ?? "<300ms"} api p95 response time` },
  {
    text: `${approvalTime?.metric ?? "-60%"} process time cut — citrus fiztory`,
  },
];

function useTypedBoot(lines: BootLine[]) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [reduced, setReduced] = useState<boolean | null>(null);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);
    const listener = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener("change", listener);
    return () => mql.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    if (reduced === null) return; // wait for the check above before animating
    if (reduced) {
      setVisibleLines(lines.length);
      return;
    }
    if (visibleLines >= lines.length) return;
    const current = lines[visibleLines].text;
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 18);
      return () => clearTimeout(t);
    }
    const pause = setTimeout(() => {
      setVisibleLines((v) => v + 1);
      setCharIndex(0);
    }, 260);
    return () => clearTimeout(pause);
  }, [charIndex, visibleLines, lines, reduced]);

  return { visibleLines, charIndex, reduced: !!reduced };
}

function TerminalPanel() {
  const { visibleLines, charIndex, reduced } = useTypedBoot(bootLines);

  return (
    <div className="hero-terminal w-full max-w-xl rounded-lg border border-border bg-card/60 text-left shadow-sm backdrop-blur-sm">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
          <Terminal aria-hidden="true" className="h-3 w-3" />
          {siteConfig.name.toLowerCase().replace(/\s+/g, "-")} — zsh
        </span>
      </div>

      <div className="space-y-2 px-4 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        {bootLines.map((line, i) => {
          if (i > visibleLines) return null;
          const isCurrent = i === visibleLines && !reduced;
          const shown = isCurrent ? line.text.slice(0, charIndex) : line.text;
          return (
            <p
              key={line.text}
              className={
                line.isCommand
                  ? "text-muted-foreground"
                  : "pl-4 text-foreground"
              }
            >
              {line.isCommand ? (
                <span className="text-primary">$ </span>
              ) : (
                <span className="text-primary">✓ </span>
              )}
              {shown}
              {isCurrent && (
                <span className="animate-pulse text-primary">▍</span>
              )}
            </p>
          );
        })}
        {visibleLines >= bootLines.length && (
          <p className="text-muted-foreground">
            <span className="text-primary">$</span>{" "}
            <span className="animate-pulse">▍</span>
          </p>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div
        className="hero-texture pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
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

          <StaggerItem className="flex w-full justify-center">
            <TerminalPanel />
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
