import type { Project } from "@/content/types";

export const projects: Project[] = [
  {
    slug: "erp-enterprise-platform",
    name: "ERP Enterprise Platform",
    category: "Enterprise Web App",
    year: "2024",
    featured: true,
    overview:
      "A large-scale ERP platform unifying operations, inventory, and reporting for an enterprise team.",
    problem:
      "Teams juggled fragmented internal tools with inconsistent UI and slow, hard-to-maintain screens.",
    solution:
      "Built a cohesive Next.js application with an Atomic Design system, typed data flows, and documented components in Storybook.",
    architecture:
      "App Router pages compose atoms, molecules, and organisms. TanStack Query handles server state and caching; TypeScript enforces contracts end to end.",
    outcomes: [
      "Consistent design language across every module",
      "Faster feature delivery via reusable components",
      "Lower regression risk through documented, typed UI",
    ],
    stack: ["Next.js", "TypeScript", "TanStack Query", "Storybook"],
    accent: "from-indigo-500/20 to-sky-500/10",
  },
  {
    slug: "music-platform",
    name: "Music Platform",
    category: "Consumer Web App",
    year: "2023",
    featured: true,
    overview:
      "A music streaming web experience with rich, responsive browsing and playback interfaces.",
    problem:
      "Listeners needed a fast, polished interface that worked seamlessly across screen sizes.",
    solution:
      "Implemented a React.js frontend styled with TailwindCSS and Shadcn UI, wired to REST APIs for catalog and playback.",
    architecture:
      "Composable UI primitives with Shadcn UI, utility-first styling, and a clean separation between data fetching and presentation.",
    outcomes: [
      "Smooth, responsive browsing experience",
      "Reusable UI primitives for rapid iteration",
      "Clean REST integration for catalog and playback",
    ],
    stack: ["React.js", "TailwindCSS", "Shadcn UI"],
    accent: "from-fuchsia-500/20 to-pink-500/10",
  },
  {
    slug: "prayer-time-mobile-app",
    name: "Prayer Time Mobile App",
    category: "Mobile App",
    year: "2024",
    featured: true,
    overview:
      "A React Native app delivering accurate prayer schedules with a calm, focused mobile UI.",
    problem:
      "Users wanted reliable, location-aware prayer times in a distraction-free experience.",
    solution:
      "Built a cross-platform React Native app with location-based scheduling and clean, accessible mobile components.",
    architecture:
      "Component-driven React Native screens with shared UI primitives and a predictable state layer.",
    outcomes: [
      "Reliable, location-aware scheduling",
      "Clean, accessible mobile interface",
      "Reusable cross-platform components",
    ],
    stack: ["React Native"],
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    slug: "garbage-monitoring-app",
    name: "Garbage Monitoring App",
    category: "Mobile + Backend",
    year: "2024",
    overview:
      "A monitoring app tracking waste collection with a React Native client and an Express + MySQL backend.",
    problem:
      "Field operations lacked a real-time way to monitor and record waste collection data.",
    solution:
      "Delivered a full-stack solution: a React Native client backed by an Express.js API and MySQL persistence.",
    architecture:
      "React Native frontend consuming an Express.js REST API, with MySQL for structured monitoring data.",
    outcomes: [
      "Real-time monitoring in the field",
      "Structured, queryable collection data",
      "End-to-end ownership from UI to database",
    ],
    stack: ["React Native", "Express.js", "MySQL"],
    accent: "from-amber-500/20 to-orange-500/10",
  },
  {
    slug: "employee-attendance-app",
    name: "Employee Attendance App",
    category: "Mobile App",
    year: "2023",
    overview:
      "A React Native attendance app streamlining check-ins for an organization's workforce.",
    problem:
      "Manual attendance tracking was slow and error-prone for staff and administrators.",
    solution:
      "Built a mobile-first React Native app for fast, reliable check-ins and attendance records.",
    architecture:
      "React Native screens with a clear data layer and API integration handled alongside backend developers.",
    outcomes: [
      "Faster, more reliable check-ins",
      "Reduced manual tracking overhead",
      "Smooth collaboration with the backend team",
    ],
    stack: ["React Native"],
    accent: "from-violet-500/20 to-indigo-500/10",
  },
  {
    slug: "kui-itn-malang",
    name: "KUI ITN Malang Platform",
    category: "Web Platform",
    year: "2023",
    overview:
      "A web platform for KUI ITN Malang built with React.js and a full Express + MySQL backend.",
    problem:
      "The institution needed a centralized platform to manage and present its information online.",
    solution:
      "Implemented a React.js frontend with an Express.js API and MySQL database for a complete, maintainable platform.",
    architecture:
      "React.js single-page interface communicating with an Express.js REST API backed by MySQL.",
    outcomes: [
      "Centralized institutional platform",
      "Maintainable full-stack architecture",
      "Clean separation of frontend and API",
    ],
    stack: ["React.js", "Express.js", "MySQL"],
    accent: "from-sky-500/20 to-cyan-500/10",
  },
];
