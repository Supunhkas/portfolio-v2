import { ArrowDown, ArrowRight } from "lucide-react";
import type { DiagramColumn } from "@/types/case-study";
import { cn } from "@/lib/utils";

/**
 * Generic architecture diagram drawn in HTML and CSS. Columns read left to
 * right on wide screens and top to bottom on narrow ones. Nodes marked
 * `accent` sit on the path the surrounding case study is about.
 */
export function Diagram({ columns, label, className }: { columns: DiagramColumn[]; label: string; className?: string }) {
  return (
    <figure
      role="group"
      aria-label={label}
      className={cn("flex flex-col items-stretch gap-3 md:flex-row md:items-start md:gap-2", className)}
    >
      {columns.map((column, index) => (
        <div key={column.label} className="flex flex-col items-stretch gap-3 md:flex-1 md:flex-row md:items-start md:gap-2">
          <div className="flex flex-1 flex-col gap-2">
            <p className="font-mono text-xs text-muted-foreground">{column.label}</p>
            {column.nodes.map((node) => (
              <div
                key={node.title}
                className={cn(
                  "rounded-lg border bg-card px-3 py-2.5",
                  node.accent ? "border-primary/60" : "border-border",
                )}
              >
                <p className="flex items-center gap-2 text-sm font-medium">
                  {node.accent ? <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" /> : null}
                  {node.title}
                </p>
                {node.detail ? <p className="mt-0.5 text-xs text-muted-foreground">{node.detail}</p> : null}
              </div>
            ))}
          </div>
          {index < columns.length - 1 ? (
            <span aria-hidden="true" className="flex shrink-0 items-center justify-center text-muted-foreground md:pt-[3.25rem]">
              <ArrowDown className="size-4 md:hidden" strokeWidth={1.5} />
              <ArrowRight className="hidden size-4 md:block" strokeWidth={1.5} />
            </span>
          ) : null}
        </div>
      ))}
    </figure>
  );
}
