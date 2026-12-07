export interface NavSection {
  id: string;
  label: string;
  showInNav?: boolean;
  /** External destination. Rendered as a link that opens in a new tab. */
  href?: string;
}

export const sections: NavSection[] = [
  { id: "home", label: "Home", showInNav: false },
  { id: "services", label: "Services", showInNav: true },
  { id: "work", label: "Work", showInNav: true },
  { id: "experience", label: "Experience", showInNav: true },
  { id: "about", label: "About", showInNav: false },
  { id: "contact", label: "Contact", showInNav: true },
  {
    id: "github",
    label: "GitHub",
    showInNav: true,
    href: "https://github.com/Supunhkas",
  },
];
