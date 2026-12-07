import type { CaseStudy } from "@/types/case-study";

// Client work is described generically on purpose. Trade Easy is the owner's
// own product and is named with their approval.
// Problem, role and result come from the existing project write-ups. The
// "decision" lines are drafted from the architecture notes and need the
// owner's confirmation.
export const caseStudies: CaseStudy[] = [
  {
    id: "meeting-platform",
    title: "An enterprise meeting-minutes platform",
    kind: "Web platform",
    problem:
      "Teams needed a reliable way to turn meetings into structured records and follow-up tasks without manual note-taking.",
    role: "Tech lead and sole architect for the backend, database and frontend, and set coding standards and CI/CD for the team.",
    decision:
      "Shaped the MongoDB model around the queries the dashboards run, with indexes and aggregation pipelines, and enforced role-based access with Auth0 tokens at the API layer rather than in the UI.",
    result:
      "In production, with the integration points already in place for AI transcription and automatic task generation.",
    stack: ["NestJS", "Angular", "MongoDB", "Redis", "Docker", "Azure", "Auth0"],
    diagram: [
      {
        label: "Client",
        nodes: [{ title: "Angular app", detail: "Reactive forms, RxJS", accent: true }],
      },
      {
        label: "API",
        nodes: [
          { title: "Auth guard", detail: "Token and role check", accent: true },
          { title: "Meeting modules", detail: "NestJS services" },
        ],
      },
      {
        label: "Data",
        nodes: [
          { title: "MongoDB", detail: "Indexed, aggregations", accent: true },
          { title: "Redis", detail: "Cache" },
        ],
      },
    ],
  },
  {
    id: "trade-easy",
    title: "Trade Easy, automated futures trading",
    kind: "Personal product",
    problem:
      "Watching markets and placing disciplined entries, stop-losses and take-profits around the clock is not something a person can sustain.",
    role: "Sole developer. Designed and built the whole platform: exchange integration, strategy engine, queues and dashboard.",
    decision:
      "Ran strategy evaluation and order execution on Redis-backed queues instead of inside the request path, so signals stay responsive when many strategies fire at once.",
    result:
      "Strategies enter and exit positions automatically with preset stop-loss and take-profit rules, and a live dashboard shows balance, positions and per-strategy performance.",
    stack: ["NestJS", "Next.js", "PostgreSQL", "Redis", "Bull", "Docker"],
    diagram: [
      {
        label: "Source",
        nodes: [
          { title: "Exchange API", detail: "Market data, orders" },
          { title: "Dashboard", detail: "Next.js" },
        ],
      },
      {
        label: "Backend",
        nodes: [
          { title: "Strategy queue", detail: "Bull on Redis", accent: true },
          { title: "Order workers", detail: "Execution, risk rules", accent: true },
        ],
      },
      {
        label: "Data",
        nodes: [{ title: "PostgreSQL", detail: "Trades, strategies, accounts" }],
      },
    ],
  },
  {
    id: "erp-budgeting",
    title: "A budgeting system wired into SAP Business One",
    kind: "Enterprise web app",
    problem:
      "Budget approvals and material requests ran on spreadsheets, which was slow and easy to get wrong.",
    role: "Full-stack engineer. Designed the NestJS APIs and the SAP integration, then built the Angular modules and dashboards that use them.",
    decision:
      "Put the SAP Service Layer behind NestJS endpoints and enforced the multi-level business rules in both the API and the UI, so the ERP stays the source of truth and bad data is stopped early.",
    result:
      "Budget planning, multi-level approvals and material requests now run in one workflow connected live to the ERP.",
    stack: ["NestJS", "Angular", "MongoDB", "SAP Business One", "AWS"],
    diagram: [
      {
        label: "Client",
        nodes: [{ title: "Angular dashboards", detail: "Drill-down, forms" }],
      },
      {
        label: "API",
        nodes: [
          { title: "NestJS endpoints", detail: "Business-rule validation", accent: true },
          { title: "SAP adapter", detail: "Service Layer client", accent: true },
        ],
      },
      {
        label: "Systems",
        nodes: [
          { title: "SAP Business One", detail: "Source of truth", accent: true },
          { title: "MongoDB", detail: "Workflow state" },
        ],
      },
    ],
  },
  {
    id: "offline-farm",
    title: "An offline-first farm management app",
    kind: "Mobile app",
    problem:
      "Farm teams working with poor connectivity needed to track crops from cultivation to harvest without depending on a live connection.",
    role: "Led the full-stack work: NestJS backend, sync strategy and the React Native interface.",
    decision:
      "Made the device database the primary store, with WatermelonDB on SQLite and background sync to the API, instead of treating offline as an error case.",
    result:
      "A production app that keeps working with no signal and syncs when connectivity returns.",
    stack: ["React Native", "NestJS", "WatermelonDB", "SQLite", "NativeWind"],
    diagram: [
      {
        label: "Device",
        nodes: [
          { title: "React Native UI", detail: "NativeWind" },
          { title: "Local database", detail: "WatermelonDB, SQLite", accent: true },
        ],
      },
      {
        label: "Sync",
        nodes: [{ title: "Background sync", detail: "Push and pull when online", accent: true }],
      },
      {
        label: "Backend",
        nodes: [
          { title: "NestJS API", detail: "Sync endpoints", accent: true },
          { title: "Database", detail: "Source of record" },
        ],
      },
    ],
  },
];
