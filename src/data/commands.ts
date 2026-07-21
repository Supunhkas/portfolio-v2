import { sections } from "@/data/sections";
import { siteConfig } from "@/data/site";

export type CommandType = "navigate" | "resume" | "theme" | "external" | "assistant";

export interface CommandItemData {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "External";
  type: CommandType;
  targetId?: string;
  href?: string;
}

const githubUrl = siteConfig.social.find((s) => s.icon === "github")?.url;
const linkedinUrl = siteConfig.social.find((s) => s.icon === "linkedin")?.url;

export const commandItems: CommandItemData[] = [
  ...sections.map((s) => ({
    id: `nav-${s.id}`,
    label: s.id === "home" ? "Home" : s.label,
    group: "Navigate" as const,
    type: "navigate" as const,
    targetId: s.id,
  })),
  { id: "action-resume", label: "Download Resume", group: "Actions", type: "resume" },
  { id: "action-contact", label: "Contact Me", group: "Actions", type: "navigate", targetId: "contact" },
  { id: "action-projects", label: "View Projects", group: "Actions", type: "navigate", targetId: "projects" },
  { id: "action-theme", label: "Toggle Theme", group: "Actions", type: "theme" },
  { id: "action-assistant", label: "Ask Supun (AI)", group: "Actions", type: "assistant" },
  ...(githubUrl
    ? [{ id: "external-github", label: "Open GitHub Profile", group: "External" as const, type: "external" as const, href: githubUrl }]
    : []),
  ...(linkedinUrl
    ? [{ id: "external-linkedin", label: "Open LinkedIn Profile", group: "External" as const, type: "external" as const, href: linkedinUrl }]
    : []),
];
