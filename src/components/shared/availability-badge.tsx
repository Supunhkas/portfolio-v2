import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function AvailabilityBadge({ className }: { className?: string }) {
  const isOpen = siteConfig.availability.status !== "not-looking";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1.5 font-mono text-xs text-muted-foreground",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        {isOpen ? (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
        ) : null}
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            isOpen ? "bg-primary" : "bg-muted-foreground"
          )}
        />
      </span>
      {siteConfig.availability.label}
    </div>
  );
}
