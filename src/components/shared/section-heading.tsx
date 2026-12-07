import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** HTTP method shown in the route label, for example "GET". */
  method?: string;
  /** Route path shown in the label, for example "/services". */
  route: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ method = "GET", route, title, description, className }: SectionHeadingProps) {
  return (
    <ScrollReveal className={cn("max-w-3xl", className)}>
      <p className="font-mono text-xs text-muted-foreground">
        <span className="text-primary">{method}</span> {route}
      </p>
      <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1] font-medium tracking-[-0.02em]">{title}</h2>
      {description ? (
        <p className="mt-4 max-w-xl text-base/7 text-pretty text-muted-foreground">{description}</p>
      ) : null}
    </ScrollReveal>
  );
}
