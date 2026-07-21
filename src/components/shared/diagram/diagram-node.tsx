import type { DiagramNode as DiagramNodeType } from "@/types/diagram";

export function DiagramNode({ node }: { node: DiagramNodeType }) {
  return (
    <div className="flex min-h-20 w-full flex-col items-center justify-center gap-0.5 rounded-lg border border-border bg-card px-4 py-3 text-center sm:w-40">
      <p className="text-sm font-semibold">{node.label}</p>
      {node.sublabel ? <p className="text-xs text-muted-foreground">{node.sublabel}</p> : null}
    </div>
  );
}
