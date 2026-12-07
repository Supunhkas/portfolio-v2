import type { ExperienceEntry } from "@/types/experience";

// Newest first. Dates follow the owner's own list, not the older CV.
export const experience: ExperienceEntry[] = [
  {
    id: "infinitum360-senior",
    company: "Infinitum360",
    role: "Senior Software Engineer",
    startDate: "2026-09",
    endDate: "present",
  },
  {
    id: "digitus-senior",
    company: "Digitus Tec",
    role: "Senior Software Engineer",
    startDate: "2025-05",
    endDate: "2026-08",
    summary:
      "Owned the full stack of a greenfield enterprise meeting-management platform, from architecture and data model to shipped UI, and set coding standards and CI/CD for the team.",
    tech: ["NestJS", "Angular", "MongoDB", "Redis", "Docker", "Azure", "Auth0"],
  },
  {
    id: "digitus-swe",
    company: "Digitus Tec",
    role: "Software Engineer",
    startDate: "2024-11",
    endDate: "2025-04",
    summary:
      "Built an enterprise budgeting platform integrated with SAP Business One, and led an offline-first mobile app for farm management.",
    tech: ["NestJS", "Angular", "React Native", "MongoDB", "SAP Business One", "AWS"],
  },
  {
    id: "digitus-associate",
    company: "Digitus Tec",
    role: "Associate Software Engineer",
    startDate: "2023-08",
    endDate: "2024-10",
    summary:
      "Designed and built a surgical records app end to end, replacing paper-based hospital processes with role-based mobile workflows.",
    tech: ["React Native", "NestJS", "MongoDB", "AWS"],
  },
  {
    id: "dockyard-intern",
    company: "Dockyard Total Solutions",
    role: "Software Engineer Intern",
    startDate: "2022-09",
    endDate: "2023-08",
    summary:
      "Revamped a mobile attendance app with Expo and React Native, and built React front-end features and C# business-automation tools.",
    tech: ["React Native", "Expo", "React", "C#"],
  },
];
