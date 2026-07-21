import { Download, ExternalLink, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { skills } from "@/data/skills";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const topSkills = skills.filter((s) => s.level === 5).map((s) => s.name);

export function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Resume"
        title="The short version, on paper"
        description="A one-page summary of the experience above — ready to share with your team."
      />

      <ScrollReveal className="mt-12">
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-5 py-3">
            <FileText aria-hidden="true" className="h-4 w-4 text-primary" />
            <span className="font-mono text-xs text-muted-foreground">
              {siteConfig.name.replace(" ", "_")}_Resume.pdf
            </span>
          </div>

          <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{siteConfig.name}</h3>
              <p className="mt-1 text-muted-foreground">{siteConfig.role}</p>
              <p className="mt-4 text-sm text-pretty text-muted-foreground">{siteConfig.shortStatement}</p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {topSkills.map((name) => (
                  <Badge key={name} variant="secondary" className="font-mono text-[11px] font-normal">
                    {name}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-border pt-6 text-sm md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Experience</p>
                <p className="mt-1 font-medium">{siteConfig.yearsExperience}+ years, full-stack</p>
              </div>
              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Location</p>
                <p className="mt-1 font-medium">{siteConfig.location}</p>
              </div>
              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Education</p>
                <p className="mt-1 font-medium">{education.degree}</p>
                <p className="text-muted-foreground">
                  {education.institution}, {education.startYear}–{education.endYear}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-border px-6 py-5 sm:px-10">
            <Button asChild>
              <a href={siteConfig.resumeUrl} download>
                Download PDF
                <Download aria-hidden="true" className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
                Open in new tab
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
