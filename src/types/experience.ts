export interface ExperienceProject {
  name: string;
  description: string;
  tech: string[];
  highlights: string[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  startDate: string;
  endDate: string | "present";
  location?: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  tech: string[];
  projects?: ExperienceProject[];
  isMilestone?: boolean;
}
