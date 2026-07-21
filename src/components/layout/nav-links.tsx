"use client";

import { sections } from "@/data/sections";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const navSections = sections.filter((s) => s.showInNav);

export function NavLinks({ className }: { className?: string }) {
  const activeId = useScrollSpy(navSections.map((s) => s.id));

  return (
    <nav aria-label="Primary" className={cn("flex items-center gap-1", className)}>
      {navSections.map((section) => (
        <button
          key={section.id}
          type="button"
          onClick={() => scrollToSection(section.id)}
          className={cn(
            "rounded-md px-3 py-2 text-sm font-medium transition-colors",
            "focus-visible:ring-ring focus-visible:ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
            activeId === section.id
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {section.label}
        </button>
      ))}
    </nav>
  );
}
