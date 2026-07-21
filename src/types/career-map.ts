export type CareerMapColumn = "career" | "skills" | "projects" | "technologies";

export interface CareerMapNode {
  id: string;
  column: CareerMapColumn;
  label: string;
  sublabel?: string;
}

export interface CareerMapEdge {
  from: string;
  to: string;
}
