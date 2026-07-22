export interface SocialLink {
  label: string;
  url: string;
  icon: "github" | "linkedin" | "email";
  isPlaceholder?: boolean;
}

export type AvailabilityStatus = "open" | "selective" | "not-looking";

export interface SiteConfig {
  name: string;
  role: string;
  tagline: string;
  shortStatement: string;
  yearsExperience: number;
  location: string;
  locationShort: string;
  email: string;
  phone: string;
  domain: string;
  availability: {
    status: AvailabilityStatus;
    label: string;
  };
  social: SocialLink[];
  resumeUrl: string;
  keywords: string[];
  heroStack: string[];
}
