import { cn } from "@/lib/utils";

export function SkillLevel({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={cn("h-1 w-3 rounded-full", i < level ? "bg-primary" : "bg-border")}
        />
      ))}
    </div>
  );
}
