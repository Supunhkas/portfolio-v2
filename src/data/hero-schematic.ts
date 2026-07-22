import { siteConfig } from "@/data/site";
import { skills } from "@/data/skills";
import type { HeroCallout } from "@/types/hero-schematic";

const hasSapB1 = skills.some((s) => s.name === "SAP Business One Integration");

export const heroCallouts: HeroCallout[] = [
  { id: "role", label: siteConfig.role.toUpperCase(), quadrant: "top-left", accent: "primary" },
  {
    id: "experience",
    label: `${siteConfig.yearsExperience}+ YRS EXPERIENCE`,
    quadrant: "top-right",
    accent: "secondary",
  },
  {
    id: "stack",
    label: siteConfig.heroStack.slice(0, 3).join(" · ").toUpperCase(),
    quadrant: "bottom-left",
    accent: "secondary",
  },
  {
    id: "specialty",
    label: hasSapB1 ? "SAP B1 INTEGRATION" : "ENTERPRISE INTEGRATIONS",
    quadrant: "bottom-right",
    accent: "primary",
  },
  {
    id: "location",
    label: siteConfig.locationShort.toUpperCase(),
    quadrant: "bottom-center",
    accent: "primary",
  },
];
