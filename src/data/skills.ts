import type { Skill, SkillCategoryMeta } from "@/types/skill";

export const skillCategories: SkillCategoryMeta[] = [
  { id: "frontend", label: "Frontend" },
  { id: "mobile", label: "Mobile" },
  { id: "backend", label: "Backend & APIs" },
  { id: "database", label: "Databases" },
  { id: "cloud-devops", label: "Cloud & DevOps" },
  { id: "ai", label: "AI & Prompt Engineering" },
  { id: "testing-quality", label: "Testing & Quality" },
  { id: "tools", label: "Tools & Collaboration" },
];

export const skills: Skill[] = [
  // Frontend
  { name: "React.js", category: "frontend", level: 5 },
  { name: "Next.js", category: "frontend", level: 5 },
  { name: "TypeScript", category: "frontend", level: 5 },
  { name: "Angular", category: "frontend", level: 5 },
  { name: "RxJS", category: "frontend", level: 4 },
  { name: "Redux", category: "frontend", level: 3 },
  { name: "Zustand", category: "frontend", level: 3 },
  { name: "Tailwind CSS", category: "frontend", level: 4 },
  { name: "Bootstrap", category: "frontend", level: 3 },

  // Mobile
  { name: "React Native", category: "mobile", level: 4 },
  { name: "Expo", category: "mobile", level: 4 },

  // Backend
  { name: "Node.js", category: "backend", level: 5 },
  { name: "NestJS", category: "backend", level: 5 },
  { name: "Express.js", category: "backend", level: 4 },
  { name: "REST API Design", category: "backend", level: 5 },
  { name: "WebSockets", category: "backend", level: 4 },
  { name: "JWT", category: "backend", level: 4 },
  { name: "SAP Business One Integration", category: "backend", level: 4 },

  // Database
  { name: "MongoDB", category: "database", level: 5 },
  { name: "PostgreSQL", category: "database", level: 4 },
  { name: "Redis", category: "database", level: 4 },
  { name: "SQLite", category: "database", level: 3 },
  { name: "Prisma ORM", category: "database", level: 3 },

  // Cloud & DevOps
  { name: "AWS (EC2, S3)", category: "cloud-devops", level: 4 },
  { name: "Microsoft Azure", category: "cloud-devops", level: 4 },
  { name: "Docker", category: "cloud-devops", level: 4 },
  { name: "CI/CD (GitLab)", category: "cloud-devops", level: 4 },

  // AI & Prompt Engineering
  { name: "Claude Code", category: "ai", level: 4 },
  { name: "GitHub Copilot", category: "ai", level: 4 },
  { name: "ChatGPT", category: "ai", level: 4 },
  { name: "Antigravity", category: "ai", level: 3 },

  // Testing & Quality
  { name: "Jest", category: "testing-quality", level: 4 },
  { name: "TDD", category: "testing-quality", level: 4 },
  { name: "Playwright", category: "testing-quality", level: 3 },
  { name: "SonarQube", category: "testing-quality", level: 3 },
  { name: "Jasmine", category: "testing-quality", level: 3 },
  { name: "Karma", category: "testing-quality", level: 3 },

  // Tools & Collaboration
  { name: "Git", category: "tools", level: 5 },
  { name: "Jira", category: "tools", level: 4 },
  { name: "Postman", category: "tools", level: 4 },
  { name: "Agile/Scrum", category: "tools", level: 4 },
  { name: "Code Reviews", category: "tools", level: 4 },
];
