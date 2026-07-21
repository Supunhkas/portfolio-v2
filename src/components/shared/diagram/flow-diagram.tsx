import type { ArchitectureTopic } from "@/types/diagram";
import { DiagramNode } from "@/components/shared/diagram/diagram-node";
import { DiagramConnector } from "@/components/shared/diagram/diagram-connector";

export function FlowDiagram({ nodes }: { nodes: ArchitectureTopic["nodes"] }) {
  return (
    <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between sm:gap-2">
      {nodes.map((node, index) => (
        <div key={node.id} className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row">
          <DiagramNode node={node} />
          {index < nodes.length - 1 ? <DiagramConnector /> : null}
        </div>
      ))}
    </div>
  );
}
