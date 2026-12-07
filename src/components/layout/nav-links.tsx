"use client";

import { ArrowUpRight } from "lucide-react";
import { sections } from "@/data/sections";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const navSections = sections.filter((s) => s.showInNav);
const spyIds = navSections.filter((s) => !s.href).map((s) => s.id);

const itemClass =
  "relative inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-2 text-sm transition-colors duration-150 focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none";

export function NavLinks({ className }: { className?: string }) {
  const activeId = useScrollSpy(spyIds);

  return (
    <nav aria-label="Primary" className={className}>
      <ul className="flex items-center gap-1">
        {navSections.map((section) => {
          const active = activeId === section.id;
          const state = active ? "text-foreground" : "text-muted-foreground hover:text-foreground";

          return (
            <li key={section.id}>
              {section.href ? (
                <a
                  href={section.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(itemClass, state)}
                >
                  {section.label}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  aria-current={active ? "location" : undefined}
                  className={cn(itemClass, state)}
                >
                  {section.label}
                  {active ? (
                    <span aria-hidden="true" className="absolute inset-x-3 -bottom-px h-px bg-primary" />
                  ) : null}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
