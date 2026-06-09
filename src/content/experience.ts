import type { ExperienceItem } from "@/content/types";

export const experience: ExperienceItem[] = [
  {
    company: "Rekosistem",
    role: "Frontend Developer",
    period: "Present",
    start: "Now",
    current: true,
    summary:
      "Maintaining and evolving internal web platforms and React Native mobile apps that keep day-to-day operations running.",
    responsibilities: [
      "Maintain and develop internal company web applications",
      "Maintain and develop mobile applications using React Native",
      "Collaborate closely with backend engineers and product teams",
      "Improve application performance and overall user experience",
      "Build reusable and scalable frontend components",
    ],
    stack: ["React", "React Native", "TypeScript", "REST APIs"],
  },
  {
    company: "Machine Vision",
    role: "Frontend Developer",
    period: "Previous",
    start: "Prev",
    summary:
      "Built ERP web applications with a strong emphasis on component architecture and documentation.",
    responsibilities: [
      "Developed ERP web applications using Next.js and TypeScript",
      "Implemented Atomic Design architecture across the codebase",
      "Managed server state with TanStack Query",
      "Built reusable component systems for product teams",
      "Integrated Storybook for component documentation",
    ],
    stack: ["Next.js", "TypeScript", "TanStack Query", "Storybook"],
  },
  {
    company: "Digital Digdaya Multi Solusi",
    role: "Frontend Developer",
    period: "Previous",
    start: "Prev",
    summary:
      "Crafted interfaces for a music streaming platform with a modern React + Tailwind stack.",
    responsibilities: [
      "Developed music platform web applications",
      "Built interfaces using React.js",
      "Implemented TailwindCSS and Shadcn UI",
      "Integrated REST APIs",
    ],
    stack: ["React", "TailwindCSS", "Shadcn UI", "REST APIs"],
  },
  {
    company: "BBPPMPV BOE Malang",
    role: "Frontend Mobile Developer Intern",
    period: "Internship",
    start: "Intern",
    summary:
      "Delivered an employee attendance mobile application while collaborating with backend developers.",
    responsibilities: [
      "Developed attendance mobile applications using React Native",
      "Collaborated with backend developers on API integration",
    ],
    stack: ["React Native"],
  },
  {
    company: "PT Indo Supporting Idea",
    role: "UI Designer",
    period: "Earlier",
    start: "Start",
    summary:
      "Designed mobile and dashboard experiences and turned ideas into interactive prototypes.",
    responsibilities: [
      "Designed mobile and dashboard interfaces",
      "Created interactive prototypes in Figma",
    ],
    stack: ["Figma", "UI Design", "Prototyping"],
  },
];
