export type ProjectCategory = "enterprise" | "freelance" | "mobile" | "personal";
export type ProjectStatus = "production" | "uat" | "concluded";

export interface ProjectLinks {
  repoUrl?: string;
  liveUrl?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  description: string;
  role: string;
  status: ProjectStatus;
  category: ProjectCategory;
  tech: string[];
  architectureNotes?: string[];
  metrics?: ProjectMetric[];
  image?: string;
  gradientSeed?: string;
  links: ProjectLinks;
  featured?: boolean;
  timeframe?: string;
}
