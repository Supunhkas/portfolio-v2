import type { LucideIcon } from "lucide-react";
import { Network, Server, Smartphone, SquareTerminal, Wrench } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Tailwind col-span classes for the 6-column grid on large screens. */
  span: string;
}

// Copy is a first draft written from the site's existing content. No prices.
export const services: Service[] = [
  {
    id: "backend-apis",
    title: "Backend APIs",
    description:
      "Typed REST and WebSocket APIs in NestJS, with authentication, validation, queues and a data model shaped around the queries your product actually runs.",
    icon: Server,
    span: "lg:col-span-4",
  },
  {
    id: "microservices",
    title: "Microservices and system design",
    description:
      "Module boundaries, service splits and async workflows planned before the code, so the system can grow without a rewrite.",
    icon: Network,
    span: "lg:col-span-2",
  },
  {
    id: "web-apps",
    title: "Web apps",
    description:
      "Next.js, React and Angular front ends on top of the API: dashboards, internal tools and customer portals.",
    icon: SquareTerminal,
    span: "lg:col-span-2",
  },
  {
    id: "mobile-apps",
    title: "Mobile apps",
    description:
      "React Native and Expo apps, including offline-first ones that keep working without a connection and sync when it returns.",
    icon: Smartphone,
    span: "lg:col-span-2",
  },
  {
    id: "code-fixes",
    title: "Code fixes",
    description:
      "An inherited or AI-generated app that works in the demo and breaks in use. I find what is actually wrong and fix it: auth, data handling, error paths and deployment.",
    icon: Wrench,
    span: "lg:col-span-2",
  },
];
