export interface DiagramNode {
  title: string;
  detail?: string;
  /** Marks the node on the path the key decision is about. */
  accent?: boolean;
}

export interface DiagramColumn {
  label: string;
  nodes: DiagramNode[];
}

export interface CaseStudy {
  id: string;
  title: string;
  kind: string;
  problem: string;
  role: string;
  decision: string;
  result: string;
  stack: string[];
  diagram: DiagramColumn[];
}
