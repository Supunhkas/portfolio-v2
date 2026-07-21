import { siteConfig } from "@/data/site";
import { sections } from "@/data/sections";
import { SocialLinks } from "@/components/shared/social-links";
import { Separator } from "@/components/ui/separator";

const navSections = sections.filter((s) => s.showInNav);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-sm font-semibold">{siteConfig.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{siteConfig.role}</p>
          </div>
          <SocialLinks />
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {navSections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="hover:text-foreground">
                {section.label}
              </a>
            ))}
          </nav>
          <p className="font-mono text-xs">
            © {year} {siteConfig.name}. Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}
