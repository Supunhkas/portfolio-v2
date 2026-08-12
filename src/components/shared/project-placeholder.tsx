import { hashString } from "@/lib/hash";
import type { Project } from "@/types/project";

const COLOR_PAIRS = [
  ["var(--chart-1)", "var(--chart-2)"],
  ["var(--chart-2)", "var(--chart-3)"],
  ["var(--chart-3)", "var(--chart-4)"],
  ["var(--chart-4)", "var(--chart-5)"],
  ["var(--chart-1)", "var(--chart-4)"],
  ["var(--chart-2)", "var(--chart-5)"],
];

const PATTERNS = ["hatch", "dots", "contour", "circuit"] as const;

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => /[a-zA-Z]/.test(w[0]))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

interface ProjectPlaceholderProps {
  project: Project;
  variant?: "card" | "cover";
}

export function ProjectPlaceholder({ project, variant = "card" }: ProjectPlaceholderProps) {
  const isCover = variant === "cover";
  const scale = isCover ? 2 : 1;
  const seed = hashString(project.gradientSeed ?? project.slug);
  const [colorA, colorB] = COLOR_PAIRS[seed % COLOR_PAIRS.length];
  const pattern = PATTERNS[seed % PATTERNS.length];
  const uid = `${project.slug}-${seed}-${variant}`;

  return (
    <div className="relative aspect-video overflow-hidden bg-card">
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorA} stopOpacity="0.35" />
            <stop offset="100%" stopColor={colorB} stopOpacity="0.2" />
          </linearGradient>

          {pattern === "hatch" && (
            <pattern
              id={`pat-${uid}`}
              width={14 * scale}
              height={14 * scale}
              patternTransform="rotate(45)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2={14 * scale} stroke={colorA} strokeOpacity="0.35" strokeWidth={scale} />
            </pattern>
          )}
          {pattern === "dots" && (
            <pattern id={`pat-${uid}`} width={18 * scale} height={18 * scale} patternUnits="userSpaceOnUse">
              <circle cx={2 * scale} cy={2 * scale} r={1.4 * scale} fill={colorA} fillOpacity="0.4" />
            </pattern>
          )}
          {pattern === "contour" && (
            <pattern id={`pat-${uid}`} width={48 * scale} height={48 * scale} patternUnits="userSpaceOnUse">
              <circle
                cx={24 * scale}
                cy={24 * scale}
                r={10 * scale}
                fill="none"
                stroke={colorB}
                strokeOpacity="0.3"
                strokeWidth={scale}
              />
              <circle
                cx={24 * scale}
                cy={24 * scale}
                r={20 * scale}
                fill="none"
                stroke={colorB}
                strokeOpacity="0.2"
                strokeWidth={scale}
              />
            </pattern>
          )}
          {pattern === "circuit" && (
            <pattern id={`pat-${uid}`} width={24 * scale} height={24 * scale} patternUnits="userSpaceOnUse">
              <path
                d={`M0 ${12 * scale}H${24 * scale}M${12 * scale} 0V${24 * scale}`}
                stroke={colorA}
                strokeOpacity="0.25"
                strokeWidth={scale}
              />
              <circle cx={12 * scale} cy={12 * scale} r={2 * scale} fill={colorB} fillOpacity="0.4" />
            </pattern>
          )}

          {!isCover && (
            <linearGradient id={`scrim-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="40%" stopColor="var(--card)" stopOpacity="0" />
              <stop offset="100%" stopColor="var(--card)" stopOpacity="0.95" />
            </linearGradient>
          )}
        </defs>

        <rect width="100%" height="100%" fill={`url(#grad-${uid})`} />
        <rect width="100%" height="100%" fill={`url(#pat-${uid})`} />
        {!isCover && <rect width="100%" height="100%" fill={`url(#scrim-${uid})`} />}
      </svg>

      <span
        className={
          isCover
            ? "absolute right-8 bottom-6 font-mono text-[12rem] leading-none font-bold text-foreground/[0.08] select-none"
            : "absolute top-3 right-4 font-mono text-5xl font-bold text-foreground/[0.06] select-none"
        }
        aria-hidden="true"
      >
        {initials(project.name)}
      </span>

      {!isCover && (
        <p className="absolute bottom-3 left-4 font-mono text-xs text-muted-foreground">{project.tagline}</p>
      )}
    </div>
  );
}
