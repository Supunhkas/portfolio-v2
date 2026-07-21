import type { ArchitectureTopic } from "@/types/diagram";

export const architectureTopics: ArchitectureTopic[] = [
  {
    id: "api-design",
    title: "API & System Design",
    narrative:
      "Modular NestJS services expose typed REST APIs consumed by dedicated frontend layers — Angular for enterprise dashboards, Next.js for customer-facing apps — keeping business logic on the server and UI layers thin and reusable.",
    nodes: [
      { id: "client", label: "Client", sublabel: "Angular / Next.js" },
      { id: "api", label: "NestJS API", sublabel: "Modular services" },
      { id: "service", label: "Service Layer", sublabel: "Business logic" },
      { id: "db", label: "Database", sublabel: "MongoDB / PostgreSQL" },
    ],
    connections: [
      { from: "client", to: "api" },
      { from: "api", to: "service" },
      { from: "service", to: "db" },
    ],
  },
  {
    id: "database-optimization",
    title: "Database Optimization",
    narrative:
      "Data models are shaped around query patterns from day one — indexed fields, aggregation pipelines, and Redis caching keep enterprise dashboards fast even as record volume grows.",
    nodes: [
      { id: "query", label: "API Request" },
      { id: "cache", label: "Redis Cache", sublabel: "Hot reads" },
      { id: "index", label: "Indexed Collections" },
      { id: "agg", label: "Aggregation Pipeline" },
    ],
    connections: [
      { from: "query", to: "cache" },
      { from: "cache", to: "index" },
      { from: "index", to: "agg" },
    ],
  },
  {
    id: "cloud-deployment",
    title: "Cloud & CI/CD",
    narrative:
      "Every service ships in Docker, deployed to AWS or Azure depending on the client's existing infrastructure, with CI/CD pipelines handling build, test, and release.",
    nodes: [
      { id: "repo", label: "Git Repository" },
      { id: "ci", label: "CI/CD Pipeline", sublabel: "GitLab" },
      { id: "docker", label: "Docker Image" },
      { id: "cloud", label: "AWS / Azure", sublabel: "EC2, S3" },
    ],
    connections: [
      { from: "repo", to: "ci" },
      { from: "ci", to: "docker" },
      { from: "docker", to: "cloud" },
    ],
  },
  {
    id: "auth",
    title: "Authentication & Access Control",
    narrative:
      "JWT-based authentication (Auth0 where required) paired with role-based access control gates every route — enforced consistently at the API layer, not just the UI.",
    nodes: [
      { id: "login", label: "Login", sublabel: "Auth0 / JWT" },
      { id: "guard", label: "Auth Guard" },
      { id: "rbac", label: "RBAC Check" },
      { id: "resource", label: "Protected Resource" },
    ],
    connections: [
      { from: "login", to: "guard" },
      { from: "guard", to: "rbac" },
      { from: "rbac", to: "resource" },
    ],
  },
  {
    id: "erp-integration",
    title: "Enterprise Integration",
    narrative:
      "For ERP-connected systems, a dedicated service layer talks to SAP Business One's Service Layer API, translating enterprise data into clean, typed contracts the rest of the application can rely on.",
    nodes: [
      { id: "app", label: "Application", sublabel: "Angular / NestJS" },
      { id: "integration", label: "Integration Service" },
      { id: "sapb1", label: "SAP B1 Service Layer" },
      { id: "erp", label: "ERP Data", sublabel: "Expenses, MRNs, Budgets" },
    ],
    connections: [
      { from: "app", to: "integration" },
      { from: "integration", to: "sapb1" },
      { from: "sapb1", to: "erp" },
    ],
  },
];
