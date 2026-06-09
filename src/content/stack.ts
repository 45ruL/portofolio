import type { JourneyStage, Principle, TechGroup } from "@/content/types";
import {
  Boxes,
  Component,
  GaugeCircle,
  GitBranch,
  Layers,
  Palette,
  PenTool,
  Recycle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UsersRound,
} from "lucide-react";

export const techGroups: TechGroup[] = [
  {
    title: "Frontend",
    description: "Core libraries and languages I build with daily.",
    icon: Component,
    items: ["React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    title: "Mobile",
    description: "Cross-platform apps for iOS and Android.",
    icon: Smartphone,
    items: ["React Native"],
  },
  {
    title: "State Management",
    description: "Predictable server and client state handling.",
    icon: Boxes,
    items: ["React Query", "TanStack Query"],
  },
  {
    title: "Styling",
    description: "Design systems and utility-first styling.",
    icon: Palette,
    items: ["Tailwind CSS", "Shadcn UI", "Bootstrap"],
  },
  {
    title: "Tools",
    description: "The workflow that keeps shipping fast and safe.",
    icon: GitBranch,
    items: ["Git", "GitHub", "Postman", "Figma", "Storybook"],
  },
];

export const principles: Principle[] = [
  {
    title: "Clean Code",
    description:
      "Readable, intention-revealing code that the next engineer can extend without friction.",
    icon: Sparkles,
  },
  {
    title: "Reusable Components",
    description:
      "Composable, well-typed building blocks that keep teams fast and interfaces consistent.",
    icon: Component,
  },
  {
    title: "Performance First",
    description:
      "Fast loads and smooth interactions, measured and optimized rather than assumed.",
    icon: GaugeCircle,
  },
  {
    title: "User-Centered Design",
    description:
      "Interfaces shaped by real user needs, accessibility, and design intent.",
    icon: UsersRound,
  },
  {
    title: "Maintainability",
    description:
      "Architecture and documentation that age well as products and teams grow.",
    icon: ShieldCheck,
  },
  {
    title: "Scalability",
    description:
      "Patterns that hold up from a single screen to an enterprise platform.",
    icon: Layers,
  },
];

export const journey: JourneyStage[] = [
  {
    title: "UI Designer",
    period: "The beginning",
    description:
      "Designing mobile and dashboard interfaces and prototyping ideas in Figma.",
    icon: PenTool,
  },
  {
    title: "Mobile Developer",
    period: "Going cross-platform",
    description:
      "Shipping React Native apps and learning to turn designs into real products.",
    icon: Smartphone,
  },
  {
    title: "Frontend Developer",
    period: "Scaling up",
    description:
      "Building ERP platforms, music apps, and internal tools with the React ecosystem.",
    icon: Recycle,
  },
  {
    title: "Frontend Engineer",
    period: "Today",
    description:
      "Owning architecture, design systems, and performance across web and mobile.",
    icon: Sparkles,
  },
];
