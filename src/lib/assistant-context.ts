import { siteConfig } from "@/data/site";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { achievements } from "@/data/achievements";
import { education } from "@/data/education";
import { formatDateRange } from "@/lib/format-date";

export function buildAssistantContext(): string {
  const experienceBlock = experience
    .map((entry) => {
      const dates = formatDateRange(entry.startDate, entry.endDate);
      const responsibilities = entry.responsibilities.map((r) => `  - ${r}`).join("\n");
      return `### ${entry.role} — ${entry.company} (${dates})\n${entry.summary}\nTech: ${entry.tech.join(", ")}\n${responsibilities}`;
    })
    .join("\n\n");

  const projectsBlock = projects
    .map((p) => {
      const metrics = p.metrics?.map((m) => `${m.label}: ${m.value}`).join(", ") ?? "";
      return `### ${p.name}\n${p.tagline}\nProblem: ${p.problem}\nWhat it is: ${p.description}\nRole: ${p.role}\nTech: ${p.tech.join(", ")}${metrics ? `\nOutcomes: ${metrics}` : ""}`;
    })
    .join("\n\n");

  const skillsBlock = skills.map((s) => s.name).join(", ");

  const achievementsBlock = achievements
    .map((a) => `- ${a.metric} ${a.label} — ${a.context}`)
    .join("\n");

  return `# About ${siteConfig.name}

Role: ${siteConfig.role}, ${siteConfig.yearsExperience}+ years of experience.
Location: ${siteConfig.location}
Summary: ${siteConfig.shortStatement}

## Work Experience
${experienceBlock}

## Featured Projects
${projectsBlock}

## Skills
${skillsBlock}

## Achievements
${achievementsBlock}

## Education
${education.degree} (${education.honors}), ${education.institution}, ${education.startYear}–${education.endYear}, GPA ${education.gpa}

## Contact
Email: ${siteConfig.email}
LinkedIn and GitHub links are available in the site footer/header.`;
}
