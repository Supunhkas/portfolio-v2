"use client";

import { useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { sections } from "@/data/sections";
import { scrollToSection } from "@/lib/scroll";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { SocialLinks } from "@/components/shared/social-links";
import { cn } from "@/lib/utils";

const navSections = sections.filter((s) => s.showInNav);
const spyIds = navSections.filter((s) => !s.href).map((s) => s.id);

const rowClass =
  "focus-visible:ring-ring flex h-11 w-full cursor-pointer items-center justify-between rounded-lg px-3 text-left text-base transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const activeId = useScrollSpy(spyIds);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="md:hidden">
          <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <SheetHeader>
          <SheetTitle className="font-mono text-sm font-normal text-muted-foreground">Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-4">
          <ul className="flex flex-col gap-1">
            {navSections.map((section) => (
              <li key={section.id}>
                {section.href ? (
                  <a
                    href={section.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(rowClass, "text-muted-foreground hover:bg-accent hover:text-foreground")}
                  >
                    {section.label}
                    <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      scrollToSection(section.id);
                      setOpen(false);
                    }}
                    aria-current={activeId === section.id ? "location" : undefined}
                    className={cn(
                      rowClass,
                      activeId === section.id
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    {section.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto px-4 pb-4">
          <SocialLinks />
        </div>
      </SheetContent>
    </Sheet>
  );
}
