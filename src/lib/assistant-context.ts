import { siteConfig } from "@/data/site";
import { experience } from "@/data/experience";
import { caseStudies } from "@/data/case-studies";
import { services } from "@/data/services";
import { skills } from "@/data/skills";
import { education } from "@/data/education";
import { formatDateRange } from "@/lib/format-date";

export function buildAssistantContext(): string {
  const experienceBlock = experience
    .map((entry) => {
      const dates = formatDateRange(entry.startDate, entry.endDate);
      const lines = [`### ${entry.role}, ${entry.company} (${dates})`];
      if (entry.summary) lines.push(entry.summary);
      if (entry.tech) lines.push(`Tech: ${entry.tech.join(", ")}`);
      return lines.join("\n");
    })
    .join("\n\n");

  const servicesBlock = services.map((s) => `- ${s.title}: ${s.description}`).join("\n");

  const workBlock = caseStudies
    .map(
      (c) =>
        `### ${c.title}\nProblem: ${c.problem}\nRole: ${c.role}\nKey decision: ${c.decision}\nResult: ${c.result}\nTech: ${c.stack.join(", ")}`,
    )
    .join("\n\n");

  const skillsBlock = skills.map((s) => s.name).join(", ");

  return `# About ${siteConfig.name}

Role: ${siteConfig.role}
Location: ${siteConfig.location}
Summary: ${siteConfig.shortStatement}
Availability: ${siteConfig.availability.label}

## Services
${servicesBlock}

## Work Experience
${experienceBlock}

## Selected Work (client names are intentionally left out)
${workBlock}

## Skills
${skillsBlock}

## Education
${education.degree} (${education.honors}), ${education.institution}, ${education.startYear}–${education.endYear}

## Contact
Email: ${siteConfig.email}
LinkedIn and GitHub links are in the site footer and header.`;
}
