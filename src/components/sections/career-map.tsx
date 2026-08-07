"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { careerMapEdges, careerMapNodes } from "@/data/career-map";
import type { CareerMapColumn, CareerMapEdge } from "@/types/career-map";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const columns: { id: CareerMapColumn; title: string }[] = [
  { id: "career", title: "Career" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "technologies", title: "Technologies" },
];

interface PathData {
  key: string;
  d: string;
  from: string;
  to: string;
}

function buildAdjacency(edges: CareerMapEdge[]): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();
  for (const { from, to } of edges) {
    if (!map.has(from)) map.set(from, new Set());
    if (!map.has(to)) map.set(to, new Set());
    map.get(from)!.add(to);
    map.get(to)!.add(from);
  }
  return map;
}

const careerMapAdjacency = buildAdjacency(careerMapEdges);

function getConnectedIds(activeId: string | null, adjacency: Map<string, Set<string>>): Set<string> {
  const connected = new Set<string>();
  if (!activeId) return connected;
  connected.add(activeId);
  const queue = [activeId];
  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const neighbor of adjacency.get(current) ?? []) {
      if (!connected.has(neighbor)) {
        connected.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return connected;
}

export function CareerMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [paths, setPaths] = useState<PathData[]>([]);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const activeId = hoverId ?? pinnedId;

  const computePaths = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();

    const next: PathData[] = [];
    for (const edge of careerMapEdges) {
      const fromEl = nodeRefs.current.get(edge.from);
      const toEl = nodeRefs.current.get(edge.to);
      if (!fromEl || !toEl) continue;

      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();

      const x1 = fromRect.right - containerRect.left;
      const y1 = fromRect.top + fromRect.height / 2 - containerRect.top;
      const x2 = toRect.left - containerRect.left;
      const y2 = toRect.top + toRect.height / 2 - containerRect.top;
      const midX = (x1 + x2) / 2;

      next.push({
        key: `${edge.from}->${edge.to}`,
        d: `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`,
        from: edge.from,
        to: edge.to,
      });
    }
    setPaths(next);
  }, []);

  useEffect(() => {
    computePaths();
    const observer = new ResizeObserver(() => computePaths());
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener("resize", computePaths);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computePaths);
    };
  }, [computePaths]);

  const connectedIds = useMemo(
    () => getConnectedIds(activeId, careerMapAdjacency),
    [activeId]
  );

  return (
    <section id="career-map" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Career Map"
        title="How my career, skills, and projects connect"
        description="Hover or focus a node to trace the path — from a role, through the capabilities it built, to the projects and technologies that came out of it."
      />

      <div ref={containerRef} className="relative mt-12">
        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block" aria-hidden="true">
          {paths.map((path) => {
            const isActive = activeId ? connectedIds.has(path.from) && connectedIds.has(path.to) : false;
            return (
              <path
                key={path.key}
                d={path.d}
                fill="none"
                stroke={isActive ? "var(--primary)" : "var(--border)"}
                strokeWidth={isActive ? 1.5 : 1}
                className="transition-[stroke,stroke-width] duration-200"
              />
            );
          })}
        </svg>

        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-4 sm:gap-4">
          {columns.map((column) => (
            <div key={column.id} className="flex flex-col gap-3">
              <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                {column.title}
              </p>
              <div className="flex flex-col gap-2.5">
                {careerMapNodes
                  .filter((node) => node.column === column.id)
                  .map((node) => {
                    const isDimmed = activeId !== null && !connectedIds.has(node.id);
                    const isActive = activeId === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        ref={(el) => {
                          if (el) nodeRefs.current.set(node.id, el);
                          else nodeRefs.current.delete(node.id);
                        }}
                        onMouseEnter={() => setHoverId(node.id)}
                        onMouseLeave={() => setHoverId(null)}
                        onFocus={() => setHoverId(node.id)}
                        onBlur={() => setHoverId(null)}
                        onClick={() =>
                          setPinnedId((current) => (current === node.id ? null : node.id))
                        }
                        aria-pressed={pinnedId === node.id}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-left text-xs transition-all duration-200 sm:text-sm",
                          "focus-visible:ring-ring focus-visible:ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                          isActive
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-card text-foreground hover:border-primary/50",
                          isDimmed && "opacity-30"
                        )}
                      >
                        <span className="font-medium">{node.label}</span>
                        {node.sublabel ? (
                          <span className="block text-[11px] text-muted-foreground">{node.sublabel}</span>
                        ) : null}
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
