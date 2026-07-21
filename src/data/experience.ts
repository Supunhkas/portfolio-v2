import type { ExperienceEntry } from "@/types/experience";

export const experience: ExperienceEntry[] = [
  {
    id: "digitus-senior",
    company: "Digitus Tec (Pvt) Ltd",
    role: "Senior Software Engineer",
    startDate: "2025-06",
    endDate: "present",
    location: "Sri Lanka",
    isMilestone: true,
    summary:
      "Owns the full stack for a greenfield enterprise meeting-management platform — architecture, data model, and shipped UI — while setting engineering standards for a three-person team.",
    responsibilities: [
      "Architected and led delivery of a greenfield enterprise meeting-minutes platform end-to-end, from system design to production UI",
      "Defined coding standards and CI/CD workflows for a 3-engineer team",
      "Designed modular NestJS services and consumed them through reusable Angular components (TypeScript, RxJS, Reactive Forms)",
      "Architected backend/frontend integration points for AI-based real-time transcription and automated task generation, laying the foundation for an LLM-powered assistant workflow",
      "Mentored junior engineers through code review, architecture guidance, and knowledge-sharing sessions",
    ],
    achievements: [
      "Engineered a MongoDB data model with indexing and aggregation pipelines that keeps API responses under 300ms",
      "Implemented RBAC and Auth0 JWT across the stack with Docker-based deployment",
    ],
    tech: ["Angular", "NestJS", "TypeScript", "MongoDB", "Docker", "Redis", "Azure", "Auth0", "RxJS"],
    projects: [
      {
        name: "Meeting Minutes Management Platform",
        description:
          "Enterprise platform for meeting capture, AI transcription, and automated task generation.",
        tech: ["Angular", "NestJS", "TypeScript", "MongoDB", "Docker", "Redis", "Azure", "Auth0"],
        highlights: [
          "Sub-300ms API response times via indexed MongoDB aggregation pipelines",
          "Foundation laid for an LLM-powered transcription and task-generation assistant",
        ],
      },
    ],
  },
  {
    id: "digitus-swe",
    company: "Digitus Tec (Pvt) Ltd",
    role: "Software Engineer",
    startDate: "2024-02",
    endDate: "2025-05",
    location: "Sri Lanka",
    summary:
      "Built a large-scale budget management platform with deep SAP Business One integration, and led an offline-first mobile app for farm management across Africa.",
    responsibilities: [
      "Built a large-scale Angular/NestJS enterprise application for budget planning, approval workflows, and SAP Business One integration",
      "Designed NestJS REST APIs and SAP B1 Service Layer integration",
      "Built reusable Angular modules, forms, and drill-down dashboards for expenses, budget allocation, and MRN management",
      "Implemented multi-level business-rule validation across API and UI layers",
      "Led full-stack development of an offline-first React Native app for farm management in low-connectivity regions across Africa",
      "Designed a local-first sync strategy (WatermelonDB + SQLite) with background sync, paired with a React Native UI built on NativeWind and React Native Paper",
    ],
    achievements: [
      "Cut manual budget processing time by 35%",
      "Improved data accuracy by 20% and increased user adoption by 30% through layered validation",
    ],
    tech: [
      "Angular",
      "NestJS",
      "MongoDB",
      "AWS (EC2, S3)",
      "SAP Business One",
      "React Native",
      "WatermelonDB",
      "SQLite",
      "NativeWind",
    ],
    projects: [
      {
        name: "Budget Management System",
        description: "Enterprise budgeting, multi-level approvals, and live SAP B1 integration.",
        tech: ["Angular", "NestJS", "MongoDB", "AWS (EC2, S3)", "SAP Business One"],
        highlights: ["-35% manual processing time", "+20% data accuracy", "+30% user adoption"],
      },
      {
        name: "Cyol Farm Management Application",
        description: "Offline-first cultivation-to-harvest tracking for farms across Africa.",
        tech: ["React Native", "NestJS", "WatermelonDB", "SQLite", "NativeWind"],
        highlights: ["Local-first sync built for genuinely low-connectivity regions"],
      },
    ],
  },
  {
    id: "digitus-associate",
    company: "Digitus Tec (Pvt) Ltd",
    role: "Associate Software Engineer",
    startDate: "2023-08",
    endDate: "2024-01",
    location: "Sri Lanka",
    summary:
      "Designed and built a healthcare mobile app for surgical record management end-to-end, replacing paper-based hospital processes.",
    responsibilities: [
      "Designed the backend data model and secure APIs for surgical record management",
      "Built role-based React Native interfaces for surgeons, nurses, and administrative staff",
      "Implemented secure data storage and sync between mobile clients and backend",
    ],
    achievements: [
      "Improved data accuracy by 35% by replacing paper-based processes",
      "Reduced record entry time by 40% with role-based mobile interfaces",
    ],
    tech: ["React Native", "NestJS", "MongoDB", "AWS (EC2, S3)"],
    projects: [
      {
        name: "SLVR Mobile Application",
        description: "Healthcare app for surgical record management, end-to-end.",
        tech: ["React Native", "NestJS", "MongoDB", "AWS (EC2, S3)"],
        highlights: ["+35% data accuracy", "-40% record entry time"],
      },
    ],
  },
  {
    id: "dockyard-intern",
    company: "Dockyard Total Solutions (Pvt) Ltd",
    role: "Intern Software Engineer",
    startDate: "2022-09",
    endDate: "2023-08",
    location: "Sri Lanka",
    summary:
      "Gained early full-stack exposure revamping a mobile attendance app and building business-automation tools.",
    responsibilities: [
      "Revamped the AttendMe mobile app end-to-end using Expo/React Native",
      "Developed React.js frontend features and C# Windows Forms backend/automation applications",
    ],
    achievements: ["Improved app stability by 40% and modernized the UI/UX"],
    tech: ["React Native", "Expo", "React.js", "C#", "Windows Forms"],
  },
];
