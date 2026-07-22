"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { heroCallouts } from "@/data/hero-schematic";
import type { HeroCalloutAccent, HeroCalloutQuadrant } from "@/types/hero-schematic";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

interface LinePath {
  id: string;
  d: string;
  originX: number;
  originY: number;
  anchorX: number;
  anchorY: number;
  accent: HeroCalloutAccent;
}

const positionClasses: Record<HeroCalloutQuadrant, string> = {
  "top-left": "top-0 left-0 max-w-[9rem] text-left",
  "top-right": "top-0 right-0 max-w-[9rem] text-right",
  "bottom-left": "bottom-0 left-0 max-w-[9rem] text-left",
  "bottom-right": "bottom-0 right-0 max-w-[9rem] text-right",
  "bottom-center": "bottom-[-2.75rem] left-1/2 max-w-[12rem] -translate-x-1/2 text-center",
};

const hiddenClasses: Record<HeroCalloutQuadrant, string> = {
  "top-left": "-translate-x-2 -translate-y-1 opacity-0",
  "top-right": "translate-x-2 -translate-y-1 opacity-0",
  "bottom-left": "-translate-x-2 translate-y-1 opacity-0",
  "bottom-right": "translate-x-2 translate-y-1 opacity-0",
  "bottom-center": "translate-y-1 opacity-0",
};

const visibleTransform = "translate-x-0 translate-y-0 opacity-100";

function accentVar(accent: HeroCalloutAccent) {
  // --secondary is a low-lightness token meant for chip backgrounds, not foreground
  // strokes/glow — use --secondary-foreground (its bright, legible counterpart) instead.
  return accent === "primary" ? "var(--primary)" : "var(--secondary-foreground)";
}

export function HeroSchematic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const calloutRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const pathRefs = useRef<Map<string, SVGPathElement>>(new Map());
  const nodeRefs = useRef<Map<string, SVGCircleElement>>(new Map());
  const [linePaths, setLinePaths] = useState<LinePath[]>([]);
  const [lineDurations, setLineDurations] = useState<Record<string, number>>({});
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  const computeLines = useCallback(() => {
    const container = containerRef.current;
    const nameEl = nameRef.current;
    if (!container || !nameEl) return;

    const containerRect = container.getBoundingClientRect();
    const nameRect = nameEl.getBoundingClientRect();
    const nameCenterX = nameRect.left + nameRect.width / 2 - containerRect.left;

    const next: LinePath[] = [];
    for (const callout of heroCallouts) {
      const el = calloutRefs.current.get(callout.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();

      const isLeft = callout.quadrant.includes("left");
      const isTop = callout.quadrant.includes("top");
      const isCenter = callout.quadrant === "bottom-center";

      const originX = isCenter
        ? nameCenterX
        : nameCenterX + (isLeft ? -nameRect.width * 0.32 : nameRect.width * 0.32);
      const originY = isTop ? nameRect.top - containerRect.top : nameRect.bottom - containerRect.top;

      const anchorX = isCenter
        ? rect.left + rect.width / 2 - containerRect.left
        : isLeft
          ? rect.right - containerRect.left
          : rect.left - containerRect.left;
      const anchorY = rect.top + rect.height / 2 - containerRect.top;

      const d = isCenter
        ? `M ${originX} ${originY} L ${anchorX} ${anchorY}`
        : `M ${originX} ${originY} L ${originX} ${(originY + anchorY) / 2} L ${anchorX} ${(originY + anchorY) / 2} L ${anchorX} ${anchorY}`;

      next.push({ id: callout.id, d, originX, originY, anchorX, anchorY, accent: callout.accent });
    }
    setLinePaths(next);
  }, []);

  useLayoutEffect(() => {
    computeLines();
    const observer = new ResizeObserver(() => computeLines());
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener("resize", computeLines);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computeLines);
    };
  }, [computeLines]);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const durations: Record<string, number> = {};

    linePaths.forEach(({ id }, index) => {
      const pathEl = pathRefs.current.get(id);
      if (!pathEl) return;
      const length = pathEl.getTotalLength();
      const duration = Math.min(1100, Math.max(500, length * 1.4));
      const delay = index * 120;
      durations[id] = duration;

      pathEl.style.strokeDasharray = `${length}`;
      pathEl.style.strokeDashoffset = inView ? "0" : `${length}`;
      pathEl.style.transition = prefersReducedMotion
        ? ""
        : `stroke-dashoffset ${duration}ms ease-out ${delay}ms, stroke-width 200ms ease-out, opacity 200ms ease-out`;
    });

    setLineDurations(durations);

    if (prefersReducedMotion) return;

    const cleanupFns: (() => void)[] = [];
    linePaths.forEach(({ id }) => {
      const pathEl = pathRefs.current.get(id);
      if (!pathEl) return;
      const handleEnd = (event: TransitionEvent) => {
        if (event.propertyName !== "stroke-dashoffset") return;
        nodeRefs.current.get(`${id}-origin`)?.classList.add("hero-node--active");
        nodeRefs.current.get(`${id}-anchor`)?.classList.add("hero-node--active");
      };
      pathEl.addEventListener("transitionend", handleEnd);
      cleanupFns.push(() => pathEl.removeEventListener("transitionend", handleEnd));
    });
    return () => cleanupFns.forEach((fn) => fn());
  }, [linePaths, inView]);

  return (
    <div
      ref={(el) => {
        containerRef.current = el;
        viewRef.current = el;
      }}
      className="relative w-full"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      >
        {linePaths.map(({ id, d, originX, originY, anchorX, anchorY, accent }) => {
          const isHovered = hoveredId === id;
          return (
            <g key={id} style={{ "--line-accent": accentVar(accent) } as React.CSSProperties}>
              <path
                ref={(el) => {
                  if (el) pathRefs.current.set(id, el);
                  else pathRefs.current.delete(id);
                }}
                d={d}
                className={cn("hero-leader-line", isHovered && "hero-leader-line--hovered")}
              />
              <circle
                ref={(el) => {
                  if (el) nodeRefs.current.set(`${id}-origin`, el);
                  else nodeRefs.current.delete(`${id}-origin`);
                }}
                cx={originX}
                cy={originY}
                r={2.5}
                className={cn("hero-node", isHovered && "hero-node--hovered")}
              />
              <circle
                ref={(el) => {
                  if (el) nodeRefs.current.set(`${id}-anchor`, el);
                  else nodeRefs.current.delete(`${id}-anchor`);
                }}
                cx={anchorX}
                cy={anchorY}
                r={2.5}
                className={cn("hero-node", isHovered && "hero-node--hovered")}
              />
            </g>
          );
        })}
      </svg>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        {heroCallouts.map((callout, index) => {
          const isHovered = hoveredId === callout.id;
          return (
            <div
              key={callout.id}
              ref={(el) => {
                if (el) calloutRefs.current.set(callout.id, el);
                else calloutRefs.current.delete(callout.id);
              }}
              onMouseEnter={() => setHoveredId(callout.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={
                {
                  "--line-accent": accentVar(callout.accent),
                  transitionDelay: inView
                    ? `${index * 120 + (lineDurations[callout.id] ?? 700)}ms`
                    : undefined,
                } as React.CSSProperties
              }
              className={cn(
                "hero-callout-chip pointer-events-auto absolute rounded-full px-2.5 py-1 font-mono text-xs tracking-widest text-muted-foreground uppercase transition-all duration-500 ease-out motion-reduce:transition-none",
                positionClasses[callout.quadrant],
                inView ? visibleTransform : hiddenClasses[callout.quadrant],
                isHovered && "hero-callout-chip--hovered -translate-y-0.5"
              )}
            >
              {callout.label}
            </div>
          );
        })}
      </div>

      <h1
        ref={nameRef}
        className="relative z-10 mx-auto w-fit py-8 text-center text-5xl leading-tight font-semibold tracking-tight text-balance sm:text-6xl lg:py-20"
      >
        {siteConfig.name}
      </h1>

      <ul className="mt-2 flex flex-col items-center gap-2.5 lg:hidden">
        {heroCallouts.map((callout) => (
          <li key={callout.id} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-5"
              style={{ backgroundColor: accentVar(callout.accent) }}
            />
            <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              {callout.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
