import { Cloud, Code2, Database, Server, Sparkles, TestTube2, Wrench } from "lucide-react";
import type { SkillCategory } from "@/types/skill";
import { skillCategories, skills } from "@/data/skills";
import { SectionHeading } from "@/components/shared/section-heading";
import { SkillLevel } from "@/components/shared/skill-level";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categoryIcons: Record<SkillCategory, React.ComponentType<{ className?: string }>> = {
  frontend: Code2,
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
        description="A full-stack toolkit spanning frontend, backend, data, cloud, and the AI-assisted workflows I use to ship faster."
      />

      <Tabs defaultValue="all" className="mt-12">
        <TabsList className="h-auto flex-wrap justify-start gap-1 bg-transparent p-0">
          <TabsTrigger
            value="all"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            All
          </TabsTrigger>
          {skillCategories.map((cat) => (
            <TabsTrigger
              key={cat.id}
              value={cat.id}
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all">
          <SkillGrid categorySkills={skills} />
        </TabsContent>
        {skillCategories.map((cat) => (
          <TabsContent key={cat.id} value={cat.id}>
            <SkillGrid categorySkills={skills.filter((s) => s.category === cat.id)} />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function SkillGrid({ categorySkills }: { categorySkills: typeof skills }) {
  return (
    <StaggerList className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {categorySkills.map((skill) => {
        const Icon = categoryIcons[skill.category];
        return (
          <StaggerItem key={skill.name}>
            <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
                <span className="truncate text-sm font-medium">{skill.name}</span>
              </div>
              <SkillLevel level={skill.level} />
            </div>
          </StaggerItem>
        );
      })}
    </StaggerList>
  );
}
