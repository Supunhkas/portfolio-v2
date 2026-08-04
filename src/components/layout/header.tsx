"use client";

import { useEffect, useState } from "react";
import { Command } from "lucide-react";
import { siteConfig } from "@/data/site";
import { NavLinks } from "@/components/layout/nav-links";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { useCommandPalette } from "@/components/command-palette/command-palette-provider";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export function Header() {
  const { setOpen } = useCommandPalette();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const slug = siteConfig.name.toLowerCase().split(" ")[0];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md transition-shadow duration-300",
          scrolled ? "border-border shadow-sm" : "border-border/60",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="group flex cursor-pointer items-baseline font-mono text-sm font-semibold tracking-tight"
          >
            <span className="text-muted-foreground">~/</span>
            <span>{slug}</span>
            <span className="motion-reduce:animate-none ml-0.5 text-primary opacity-0 transition-opacity group-hover:animate-pulse group-hover:opacity-100">
              _
            </span>
          </button>

          <NavLinks className="hidden md:flex" />

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setOpen(true)}
              className="hidden gap-2 text-muted-foreground sm:flex"
            >
              <Command aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="text-xs">Search</span>
              <kbd className="ml-1 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">
                ⌘K
              </kbd>
            </Button>
            <ThemeToggle />
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
