import type { Achievement } from "@/types/achievement";

export function StatCard({ achievement }: { achievement: Achievement }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <p className="font-mono text-3xl font-semibold text-primary">{achievement.metric}</p>
      <p className="mt-1 text-sm font-medium">{achievement.label}</p>
      <p className="mt-2 text-xs text-pretty text-muted-foreground">{achievement.context}</p>
    </div>
  );
}
