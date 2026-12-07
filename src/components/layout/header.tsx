"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { NavLinks } from "@/components/layout/nav-links";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const slug = siteConfig.name.toLowerCase().split(" ")[0];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md transition-colors duration-300",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => scrollToSection("home")}
          className="group focus-visible:ring-ring flex cursor-pointer items-baseline rounded-md font-mono text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="text-muted-foreground">~/</span>
          <span>{slug}</span>
          <span
            aria-hidden="true"
            className="ml-0.5 text-primary opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            _
          </span>
        </button>

        <NavLinks className="hidden md:flex" />

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
