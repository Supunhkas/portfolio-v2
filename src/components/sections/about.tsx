import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const slug = siteConfig.name.toLowerCase().replace(/\s+/g, "-");

const profile: [key: string, value: string][] = [
  ["based_in", siteConfig.location],
  ["focus", "NestJS, TypeScript, Next.js, React Native"],
  ["also", "Angular, MongoDB, PostgreSQL, AWS"],
  ["education", "BICT (Hons), Rajarata University of Sri Lanka"],
  ["available_for", "freelance projects and select roles"],
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 pt-24 pb-8 sm:px-6 lg:pt-32 lg:pb-0">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <SectionHeading
          route="/about"
          title="One engineer across the whole stack"
          description={siteConfig.shortStatement}
        />

        <ScrollReveal delay={0.05}>
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="border-b border-border px-4 py-3 font-mono text-xs text-muted-foreground">about.sh</div>
            <pre
              aria-label="Short profile of Supun Harshana"
              className="p-5 font-mono text-[13px]/6 wrap-anywhere whitespace-pre-wrap text-foreground"
            >
              <span className="text-primary">$</span> whoami{"\n"}
              <span className="text-muted-foreground">
                {slug}, {siteConfig.role.toLowerCase()}
              </span>
              {"\n\n"}
              <span className="text-primary">$</span> cat profile.json{"\n"}
              <span className="text-muted-foreground">{"{"}</span>
              {"\n"}
              {profile.map(([key, value], index) => (
                <span key={key}>
                  {"  "}
                  <span className="text-muted-foreground">&quot;{key}&quot;:</span> &quot;{value}&quot;
                  <span className="text-muted-foreground">{index < profile.length - 1 ? "," : ""}</span>
                  {"\n"}
                </span>
              ))}
              <span className="text-muted-foreground">{"}"}</span>
            </pre>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
