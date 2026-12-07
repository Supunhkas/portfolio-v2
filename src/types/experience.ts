export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | "present";
  summary?: string;
  tech?: string[];
}
