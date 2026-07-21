export type SkillCategory =
  | "frontend"
  | "mobile"
  | "backend"
  | "database"
  | "cloud-devops"
  | "ai"
  | "testing-quality"
  | "tools";

export interface Skill {
  name: string;
  category: SkillCategory;
  level: 1 | 2 | 3 | 4 | 5;
}

export interface SkillCategoryMeta {
  id: SkillCategory;
  label: string;
}
