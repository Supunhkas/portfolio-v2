"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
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
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";
import { cn } from "@/lib/utils";

const navSections = sections.filter((s) => s.showInNav);

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const activeId = useScrollSpy(navSections.map((s) => s.id));

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="cursor-pointer md:hidden"
        >
          <Menu aria-hidden="true" className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <SheetHeader>
          <SheetTitle className="font-mono text-sm text-muted-foreground">
            ~/navigate
          </SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-4">
          <StaggerList className="flex flex-col gap-1">
            {navSections.map((section) => (
              <StaggerItem key={section.id}>
                <button
                  type="button"
                  onClick={() => {
                    scrollToSection(section.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "focus-visible:ring-ring flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-left font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-2",
                    activeId === section.id
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  <span className="text-primary">$</span>
                  {section.label.toLowerCase()}
                </button>
              </StaggerItem>
            ))}
          </StaggerList>
        </nav>
        <div className="mt-auto px-4 pb-4">
          <SocialLinks />
        </div>
      </SheetContent>
    </Sheet>
  );
}
