import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Supun Harshana",
  role: "Senior Software Engineer",
  tagline: "I build scalable NestJS backends and the web and mobile apps around them",
  shortStatement:
    "I own products end to end, from system architecture and database design to shipped, production-ready UI, for enterprise platforms, ERP integrations and mobile apps.",
  yearsExperience: 4,
  location: "Gampaha, Sri Lanka",
  email: "supunh.kas@gmail.com",
  phone: "+94 70 522 5468",
  domain: "https://supunharshana.com",
  availability: {
    status: "selective",
    label: "Open to freelance and select opportunities",
  },
  social: [
    {
      label: "GitHub",
      url: "https://github.com/Supunhkas",
      icon: "github",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/supun-harshana/",
      icon: "linkedin",
    },
    {
      label: "Email",
      url: "mailto:supunh.kas@gmail.com",
      icon: "email",
    },
  ],
  // The resume download is hidden for now: the PDF still names clients and
  // carries a phone number. Re-enable once a public version exists.
  resumeUrl: "/resume/Supun_Harshana_Resume.pdf",
  keywords: [
    "NestJS developer",
    "Node.js backend engineer",
    "TypeScript",
    "Next.js developer",
    "React Native developer",
    "Angular developer",
    "Microservices",
    "Freelance software engineer",
  ],
  heroStack: [
    "NestJS",
    "Node.js",
    "TypeScript",
    "Next.js",
    "React",
    "Angular",
    "React Native",
    "MongoDB",
    "AWS",
  ],
};
