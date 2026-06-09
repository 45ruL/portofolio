import type { LucideIcon } from "lucide-react";
import type * as React from "react";

export type IconComponent = React.ComponentType<{ className?: string }>;

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconComponent;
  handle: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  location: string;
  availability: string;
  email: string;
  resumeUrl: string;
  specializations: string[];
  summary: string;
  hero: {
    headline: string;
    subheadline: string;
  };
  about: string[];
  stats: { label: string; value: number; suffix?: string }[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  start: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
  stack: string[];
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  year: string;
  featured?: boolean;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  outcomes: string[];
  stack: string[];
  accent: string;
}

export interface TechGroup {
  title: string;
  description: string;
  icon: LucideIcon;
  items: string[];
}

export interface Principle {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface JourneyStage {
  title: string;
  period: string;
  description: string;
  icon: LucideIcon;
}
