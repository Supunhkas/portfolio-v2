export interface NavSection {
  id: string;
  label: string;
  showInNav?: boolean;
}

export const sections: NavSection[] = [
  { id: "home", label: "Home", showInNav: false },
  { id: "timeline", label: "Experience", showInNav: true },
  { id: "projects", label: "Projects", showInNav: true },
  { id: "skills", label: "Skills", showInNav: true },
  { id: "career-map", label: "Career Map", showInNav: true },
  // { id: "architecture", label: "Architecture", showInNav: true },
  // { id: "achievements", label: "Achievements", showInNav: false },
  { id: "resume", label: "Resume", showInNav: true },
  { id: "contact", label: "Contact", showInNav: true },
];
