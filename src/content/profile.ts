import type { NavItem, Profile, SocialLink } from "@/content/types";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";

export const profile: Profile = {
  name: "A Asrul",
  shortName: "Asrul",
  role: "Frontend Engineer",
  location: "Indonesia",
  availability: "Open to frontend & mobile engineering roles",
  email: "asrullboss@gmail.com",
  resumeUrl: "/resume.pdf",
  specializations: [
    "React.js",
    "Next.js",
    "React Native",
    "TypeScript",
    "Frontend Architecture",
    "Design Systems",
    "Mobile Development",
  ],
  summary:
    "Frontend Engineer with experience developing enterprise web applications, ERP systems, internal company platforms, and mobile applications using React ecosystem technologies. Passionate about building scalable, maintainable, and user-friendly products while collaborating closely with designers, backend engineers, and stakeholders.",
  hero: {
    headline: "Building Modern Web & Mobile Experiences with the React Ecosystem",
    subheadline:
      "Frontend Engineer focused on scalable applications, clean architecture, and exceptional user experiences.",
  },
  about: [
    "I started out designing interfaces in Figma, obsessing over the small details that make a product feel effortless. That curiosity pulled me deeper into the stack — from prototyping screens to shipping the React Native and Next.js apps behind them.",
    "Since then I've moved from UI design to mobile development to frontend engineering, building ERP platforms, internal tooling, and consumer mobile apps. Each step taught me that great frontend work lives at the intersection of design intent, clean architecture, and real user empathy.",
    "Today I care most about building products that scale gracefully: design systems that keep teams fast, component architectures that stay maintainable as they grow, and interfaces that feel fast and considered on every device.",
  ],
  stats: [
    { label: "Years building products", value: 3, suffix: "+" },
    { label: "Apps shipped to production", value: 6 },
    { label: "Companies & teams", value: 5 },
    { label: "Reusable components authored", value: 120, suffix: "+" },
  ],
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Principles", href: "#principles" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/a-asrul",
    icon: LinkedinIcon,
    handle: "in/a-asrul",
  },
  {
    label: "GitHub",
    href: "https://github.com/45ruL",
    icon: GithubIcon,
    handle: "@45ruL",
  },
  {
    label: "Email",
    href: "mailto:asrullboss@gmail.com",
    icon: Mail,
    handle: "asrullboss@gmail.com",
  },
];
