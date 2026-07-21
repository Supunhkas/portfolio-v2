import type { Achievement } from "@/types/achievement";

export const achievements: Achievement[] = [
  {
    id: "api-latency",
    metric: "<300ms",
    label: "API response time",
    context: "MongoDB data model with indexing and aggregation pipelines on the Meeting Minutes Management Platform",
    relatedTo: "meeting-minutes-platform",
  },
  {
    id: "team-leadership",
    metric: "3",
    label: "Engineers mentored",
    context: "Set coding standards and CI/CD workflows while mentoring a team as Senior Software Engineer",
    relatedTo: "meeting-minutes-platform",
  },
  {
    id: "budget-processing",
    metric: "-35%",
    label: "Manual processing time",
    context: "Automating budget planning and approval workflows integrated with SAP Business One",
    relatedTo: "budget-management-system",
  },
  {
    id: "budget-accuracy",
    metric: "+20%",
    label: "Data accuracy",
    context: "Multi-level business-rule validation across API and UI layers",
    relatedTo: "budget-management-system",
  },
  {
    id: "budget-adoption",
    metric: "+30%",
    label: "User adoption",
    context: "Reusable Angular modules and drill-down dashboards for budget management",
    relatedTo: "budget-management-system",
  },
  {
    id: "citrus-approval",
    metric: "-60%",
    label: "Approval processing time",
    context: "Real-time WebSocket-driven approval workflow for Citrus Fiztory",
    relatedTo: "citrus-fiztory",
  },
  {
    id: "slvr-accuracy",
    metric: "+35%",
    label: "Data accuracy",
    context: "Replacing paper-based surgical record processes with a secure mobile workflow",
    relatedTo: "slvr-mobile-application",
  },
  {
    id: "slvr-entry-time",
    metric: "-40%",
    label: "Record entry time",
    context: "Role-based mobile interfaces for surgeons, nurses, and administrative staff",
    relatedTo: "slvr-mobile-application",
  },
  {
    id: "printloop-mobile",
    metric: "40%",
    label: "Mobile adoption",
    context: "Responsive, mobile-first components on PrintLoop's custom printing platform",
    relatedTo: "printloop",
  },
  {
    id: "attendme-stability",
    metric: "+40%",
    label: "App stability",
    context: "Revamping the AttendMe mobile app end-to-end with Expo/React Native",
  },
];
