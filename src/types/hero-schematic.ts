export type HeroCalloutQuadrant = "top-left" | "top-right" | "bottom-left" | "bottom-right" | "bottom-center";
export type HeroCalloutAccent = "primary" | "secondary";

export interface HeroCallout {
  id: string;
  label: string;
  quadrant: HeroCalloutQuadrant;
  accent: HeroCalloutAccent;
}
