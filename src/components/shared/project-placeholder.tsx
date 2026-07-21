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

export function ProjectPlaceholder({ project }: { project: Project }) {
  const seed = hashString(project.gradientSeed ?? project.slug);
  const [colorA, colorB] = COLOR_PAIRS[seed % COLOR_PAIRS.length];
  const pattern = PATTERNS[seed % PATTERNS.length];
  const uid = `${project.slug}-${seed}`;

  return (
    <div className="relative aspect-video overflow-hidden bg-card">
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorA} stopOpacity="0.35" />
            <stop offset="100%" stopColor={colorB} stopOpacity="0.2" />
          </linearGradient>

          {pattern === "hatch" && (
            <pattern id={`pat-${uid}`} width="14" height="14" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="14" stroke={colorA} strokeOpacity="0.35" strokeWidth="1" />
            </pattern>
          )}
          {pattern === "dots" && (
            <pattern id={`pat-${uid}`} width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill={colorA} fillOpacity="0.4" />
            </pattern>
          )}
          {pattern === "contour" && (
            <pattern id={`pat-${uid}`} width="48" height="48" patternUnits="userSpaceOnUse">
              <circle cx="24" cy="24" r="10" fill="none" stroke={colorB} strokeOpacity="0.3" strokeWidth="1" />
              <circle cx="24" cy="24" r="20" fill="none" stroke={colorB} strokeOpacity="0.2" strokeWidth="1" />
            </pattern>
          )}
          {pattern === "circuit" && (
            <pattern id={`pat-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M0 12H24M12 0V24" stroke={colorA} strokeOpacity="0.25" strokeWidth="1" />
              <circle cx="12" cy="12" r="2" fill={colorB} fillOpacity="0.4" />
            </pattern>
          )}

          <linearGradient id={`scrim-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="40%" stopColor="var(--card)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--card)" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <rect width="100%" height="100%" fill={`url(#grad-${uid})`} />
        <rect width="100%" height="100%" fill={`url(#pat-${uid})`} />
        <rect width="100%" height="100%" fill={`url(#scrim-${uid})`} />
      </svg>

      <span
        className="absolute top-3 right-4 font-mono text-5xl font-bold text-foreground/[0.06] select-none"
        aria-hidden="true"
      >
        {initials(project.name)}
      </span>

      <p className="absolute bottom-3 left-4 font-mono text-xs text-muted-foreground">{project.tagline}</p>
    </div>
  );
}
