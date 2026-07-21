export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  icon?: string;
}

export interface DiagramConnection {
  from: string;
  to: string;
  label?: string;
  direction?: "row" | "column";
}

export interface ArchitectureTopic {
  id: string;
  title: string;
  narrative: string;
  nodes: DiagramNode[];
  connections: DiagramConnection[];
}
