import { siteConfig } from "@/data/site";
import { sections } from "@/data/sections";
import { SocialLinks } from "@/components/shared/social-links";

const navSections = sections.filter((s) => s.showInNav && !s.href);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-mono text-sm font-medium">{siteConfig.name}</p>
            <p className="mt-2 max-w-xs text-sm text-pretty text-muted-foreground">
              Senior software engineer. NestJS backends, and the web and mobile apps around them.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-xs text-muted-foreground">Sections</p>
            <ul className="mt-4 space-y-2 text-sm">
              {navSections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-xs text-muted-foreground">Elsewhere</p>
            <SocialLinks className="mt-3 -ml-2" />
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 block text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        <p className="mt-12 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
          © {year} {siteConfig.name}. Based in {siteConfig.location}.
        </p>
      </div>
    </footer>
  );
}
