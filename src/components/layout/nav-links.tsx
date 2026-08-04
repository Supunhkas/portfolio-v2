"use client";

import { useEffect, useRef, useState } from "react";
import { sections } from "@/data/sections";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const navSections = sections.filter((s) => s.showInNav);

export function NavLinks({ className }: { className?: string }) {
  const activeId = useScrollSpy(navSections.map((s) => s.id));
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
  } | null>(null);

  useEffect(() => {
    const recalc = () => {
      const container = containerRef.current;
      const active = itemRefs.current[activeId ?? ""];
      if (!container || !active) {
        setIndicator(null);
        return;
      }
      const containerRect = container.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      setIndicator({
        left: activeRect.left - containerRect.left,
        width: activeRect.width,
      });
    };
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, [activeId]);

  return (
    <nav aria-label="Primary" className={cn("relative", className)}>
      <div ref={containerRef} className="relative flex items-center gap-1">
        {navSections.map((section) => (
          <button
            key={section.id}
            ref={(el) => {
              itemRefs.current[section.id] = el;
            }}
            type="button"
            onClick={() => scrollToSection(section.id)}
            className={cn(
              "relative z-10 cursor-pointer rounded-md px-3 py-2 font-mono text-xs tracking-wide uppercase transition-colors",
              "focus-visible:ring-ring focus-visible:ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
              activeId === section.id
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {section.label}
          </button>
        ))}
        {indicator && (
          <span
            aria-hidden="true"
            className="absolute bottom-0.5 h-[2px] rounded-full bg-primary transition-all duration-300 ease-out"
            style={{ left: indicator.left, width: indicator.width }}
          />
        )}
      </div>
    </nav>
  );
}
