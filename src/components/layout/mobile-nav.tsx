"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { sections } from "@/data/sections";
import { scrollToSection } from "@/lib/scroll";
import { SocialLinks } from "@/components/shared/social-links";

const navSections = sections.filter((s) => s.showInNav);

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="md:hidden">
          <Menu aria-hidden="true" className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <SheetHeader>
          <SheetTitle className="font-mono text-sm">Navigate</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
          {navSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => {
                scrollToSection(section.id);
                setOpen(false);
              }}
              className="focus-visible:ring-ring rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2"
            >
              {section.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto px-4 pb-4">
          <SocialLinks />
        </div>
      </SheetContent>
    </Sheet>
  );
}
