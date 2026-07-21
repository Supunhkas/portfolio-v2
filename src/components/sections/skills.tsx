import { Cloud, Code2, Database, Server, Smartphone, Sparkles, TestTube2, Wrench } from "lucide-react";
import type { SkillCategory } from "@/types/skill";
import { skillCategories, skills } from "@/data/skills";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";

const categoryIcons: Record<SkillCategory, React.ComponentType<{ className?: string }>> = {
  frontend: Code2,
  mobile: Smartphone,
  backend: Server,
  database: Database,
  "cloud-devops": Cloud,
  ai: Sparkles,
  "testing-quality": TestTube2,
  tools: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Technical Skills"
        title="What I build with"
        description="A full-stack toolkit spanning frontend, mobile, backend, data, cloud, and the AI-assisted workflows I use to ship faster."
      />

      <div className="mt-12 space-y-8">
        {skillCategories.map((cat) => {
          const Icon = categoryIcons[cat.id];
          const categorySkills = skills
            .filter((s) => s.category === cat.id)
            .sort((a, b) => b.level - a.level);

          return (
            <ScrollReveal key={cat.id}>
              <div className="flex items-center gap-2">
                <Icon aria-hidden="true" className="h-4 w-4 text-primary" />
                <h3 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {cat.label}
                </h3>
              </div>
              <StaggerList className="mt-3 flex flex-wrap gap-2">
                {categorySkills.map((skill) => (
                  <StaggerItem key={skill.name}>
                    <span className="inline-flex rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium">
                      {skill.name}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerList>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
