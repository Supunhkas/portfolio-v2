import { ArrowDown, ArrowRight } from "lucide-react";

export function DiagramConnector() {
  return (
    <div className="flex shrink-0 items-center justify-center text-muted-foreground">
      <ArrowDown className="h-4 w-4 sm:hidden" />
      <ArrowRight className="hidden h-4 w-4 sm:block" />
    </div>
  );
}
