import { siteConfig } from "@/data/site";

export function TechStack() {
  return (
    <section aria-label="Tech stack" className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:mt-32">
      <ul className="grid grid-cols-2 border-t border-l border-border sm:grid-cols-3 lg:grid-cols-9">
        {siteConfig.heroStack.map((tech) => (
          <li
            key={tech}
            className="flex h-16 items-center justify-center border-r border-b border-border px-2 text-center font-mono text-[13px] text-muted-foreground"
          >
            {tech}
          </li>
        ))}
      </ul>
    </section>
  );
}
