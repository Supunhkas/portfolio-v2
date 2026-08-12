import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "meeting-minutes-platform",
    name: "Meeting Minutes Management Platform",
    tagline:
      "AI-assisted meeting capture and task automation for enterprise teams",
    problem:
      "Enterprise teams needed a reliable way to turn meetings into structured records and follow-up tasks without manual note-taking overhead.",
    description:
      "A greenfield enterprise platform for capturing meeting minutes, structuring action items, and laying the groundwork for AI-driven transcription and task generation. Solely architected the backend and data model, then built the Angular frontend on top of it, while setting coding standards and CI/CD workflows for the team.",
    role: "Tech lead & full-stack engineer — sole architect for backend, database, and frontend delivery",
    status: "production",
    category: "enterprise",
    tech: [
      "Angular",
      "NestJS",
      "TypeScript",
      "MongoDB",
      "Redis",
      "Docker",
      "Azure",
      "Auth0",
      "RxJS",
    ],
    architectureNotes: [
      "Modular NestJS services expose REST APIs consumed by reusable Angular components built with Reactive Forms and RxJS",
      "MongoDB data model tuned with indexing and aggregation pipelines to keep API responses under 300ms",
      "RBAC enforced via Auth0 JWT across every layer, with Docker-based deployment to Azure",
      "Backend/frontend integration points architected to support AI real-time transcription and automated task generation",
    ],
    metrics: [
      { label: "API response time", value: "<300ms" },
      { label: "Team enabled", value: "3 engineers" },
    ],
    links: {},
    featured: true,
    timeframe: "Jun 2025 – Present",
  },
  {
    slug: "trade-easy",
    name: "Trade Easy",
    tagline: "Automated Binance Futures trading with configurable strategies",
    problem:
      "Manually watching markets and executing disciplined entries, stop-losses, and take-profits around the clock isn't something a human trader can sustain.",
    description:
      "A solo-built algorithmic trading platform that monitors Binance Futures markets, automatically enters positions based on configurable strategies, and manages risk by auto-setting stop-loss and take-profit levels — with a live dashboard for account balance, open positions, and strategy configuration.",
    role: "Sole developer — architected and built the entire platform end-to-end",
    status: "production",
    category: "personal",
    tech: [
      "NestJS",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "Bull",
      "Docker",
      "Binance API",
    ],
    architectureNotes: [
      "NestJS backend integrates with the Binance Futures API to stream market data and place orders",
      "Redis-backed Bull queues handle strategy evaluation and order execution asynchronously, keeping trade signals responsive under load",
      "PostgreSQL stores trade history, strategy configuration, and account data",
      "Next.js dashboard surfaces live balance, open positions, and per-strategy performance",
      "Multiple configurable strategies enter and exit positions automatically with pre-set stop-loss/take-profit rules",
      "Fully Dockerized for deployment",
    ],
    metrics: [
      { label: "Role", value: "Solo build" },
      { label: "Execution", value: "Fully automated" },
    ],
    links: {},
    featured: true,
    timeframe: "Personal project",
  },
  {
    slug: "budget-management-system",
    name: "Budget Management System",
    tagline:
      "Enterprise budgeting and approvals wired directly into SAP Business One",
    problem:
      "Manual, spreadsheet-driven budget approval and MRN workflows were slow and error-prone across the organization.",
    description:
      "A large-scale Angular/NestJS application covering budget planning, multi-level approvals, and live SAP Business One integration for expenses, allocations, and MRNs.",
    role: "Full-stack engineer — designed the NestJS APIs, SAP B1 Service Layer integration, and the Angular dashboards consuming them",
    status: "production",
    category: "enterprise",
    tech: ["Angular", "NestJS", "MongoDB", "AWS (EC2, S3)", "SAP Business One"],
    architectureNotes: [
      "NestJS REST APIs bridge the app to SAP Business One's Service Layer for real-time ERP data",
      "Reusable Angular modules and drill-down dashboards handle expenses, budget allocation, and MRN management",
      "Multi-level business-rule validation enforced on both the API and UI layers",
    ],
    metrics: [
      { label: "Manual processing time", value: "-35%" },
      { label: "Data accuracy", value: "+20%" },
      { label: "User adoption", value: "+30%" },
    ],
    links: {},
    featured: true,
    timeframe: "Feb 2024 – May 2025",
  },
  {
    slug: "citrus-fiztory",
    image: "/projects/citrus-fiztory.png",
    name: "Citrus Fiztory",
    tagline:
      "Full-stack restaurant management platform with real-time order flow",
    problem:
      "Restaurant operators needed a unified system to manage orders, approvals, and customer/admin communication in real time, across both web and mobile.",
    description:
      "An end-to-end restaurant management platform: a NestJS/MongoDB backend, a Next.js customer-facing web app, and an Expo-based admin mobile app, connected by WebSocket notifications, push alerts, and email integration.",
    role: "Sole architect and developer — backend, web app, and mobile admin app",
    status: "uat",
    category: "freelance",
    tech: ["Next.js", "NestJS", "MongoDB", "Expo", "WebSockets"],
    architectureNotes: [
      "NestJS/MongoDB backend serves both the Next.js customer web app and the Expo admin mobile app from one API",
      "WebSocket-driven notifications keep order status and approvals in sync in real time across clients",
      "Approval workflow redesigned around live push alerts and email integration",
    ],
    metrics: [
      { label: "Approval processing time", value: "-60%" },
      { label: "Status", value: "In UAT" },
    ],
    links: { liveUrl: "https://citrus-restaurant-fe.vercel.app" },
    featured: true,
    timeframe: "Freelance",
  },
  {
    slug: "cyol-farm-management",
    name: "Cyol Farm Management Application",
    tagline: "Offline-first cultivation tracking for farms across Africa",
    problem:
      "Farm teams operating in low-connectivity regions across Africa needed reliable cultivation-to-harvest tracking without depending on a live connection.",
    description:
      "An offline-first React Native application enabling farm teams to track crops from cultivation through harvest, syncing seamlessly once connectivity returns.",
    role: "Led full-stack development solo — backend, sync strategy, and mobile UI",
    status: "production",
    category: "mobile",
    tech: [
      "React Native",
      "NestJS",
      "WatermelonDB",
      "SQLite",
      "NativeWind",
      "React Native Paper",
    ],
    architectureNotes: [
      "Local-first client architecture using WatermelonDB + SQLite with background sync against a NestJS backend",
      "Built for genuinely low-connectivity conditions rather than treating offline as an edge case",
      "React Native UI built with NativeWind and React Native Paper for a responsive, native feel",
    ],
    metrics: [
      { label: "Region", value: "Africa-wide" },
      { label: "Connectivity model", value: "Offline-first" },
    ],
    links: {},
    featured: true,
    timeframe: "2024 – 2025",
  },
  {
    slug: "slvr-mobile-application",
    name: "SLVR Mobile Application",
    tagline: "Digitizing surgical record management for hospital teams",
    problem:
      "Surgical record-keeping relied on paper-based processes that were slow and error-prone for surgeons, nurses, and administrative staff.",
    description:
      "A healthcare mobile application that replaces paper-based surgical records with secure, role-based digital workflows for clinical teams.",
    role: "End-to-end developer — backend data model, secure APIs, and React Native UI",
    status: "production",
    category: "mobile",
    tech: ["React Native", "NestJS", "MongoDB", "AWS (EC2, S3)"],
    architectureNotes: [
      "Secure data storage and sync layer built for sensitive healthcare records",
      "Role-based interfaces tailored separately for surgeons, nurses, and administrative staff",
    ],
    metrics: [
      { label: "Data accuracy", value: "+35%" },
      { label: "Record entry time", value: "-40%" },
    ],
    links: {},
    featured: true,
    timeframe: "Aug 2023 – Jan 2024",
  },
  {
    slug: "printloop",
    name: "PrintLoop",
    tagline:
      "Custom printing platform with an interactive design-to-order flow",
    problem:
      "Customers needed an intuitive way to upload and preview custom print designs, while admins needed visibility into order status.",
    description:
      "A custom printing platform covering the customer-facing design-upload and live preview experience, plus an admin dashboard for order management.",
    role: "Frontend & API integration — design-upload UI, preview system, and admin dashboard",
    status: "concluded",
    category: "freelance",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    architectureNotes: [
      "Interactive live-preview system renders customer uploads directly onto product mockups",
      "Mobile-first responsive components across the customer and admin experiences",
    ],
    metrics: [
      { label: "Mobile adoption", value: "40%" },
      { label: "Duration", value: "6 months" },
    ],
    links: {},
    featured: false,
    timeframe: "6-month project",
  },
];
