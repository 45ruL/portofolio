# A Asrul — Portfolio

A premium, dark-mode personal portfolio for **A Asrul**, a Frontend Engineer working across the React ecosystem (React, Next.js, React Native, TypeScript).

Built to feel like a professional product engineer's personal brand site — not a resume.

## Tech Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4**
- **Framer Motion** — scroll reveals, section transitions, hover interactions, animated counters, floating background
- **shadcn/ui** (radix-nova) + **Lucide React** icons
- **next-themes** — dark mode by default

## Architecture

The codebase follows **Atomic Design** principles with a clear, scalable folder structure:

```
src/
├── app/                  # App Router: layout, page, loading/error/not-found, sitemap, robots
├── components/
│   ├── ui/               # shadcn primitives (button, card, badge, separator, tooltip)
│   ├── atoms/            # Section, SectionHeading, TechChip, AuroraBackground
│   ├── molecules/        # CodeWindow, ProjectCard, ScrollProgress
│   ├── organisms/        # Navbar, Hero, About, Experience, Projects, Stack, Principles, Journey, Contact, Footer
│   ├── motion/           # Reveal, StaggerGroup, AnimatedCounter
│   ├── icons/            # Custom brand SVG icons
│   └── providers/        # ThemeProvider
├── content/              # Typed, single-source-of-truth content (profile, experience, projects, stack)
├── hooks/                # useActiveSection
└── lib/                  # cn() utility
```

All content lives in typed modules under `src/content`, so updating copy never requires touching components.

## Features

- 8 sections: Hero, About, Experience timeline, Featured Projects (expandable case studies), Tech Stack, Engineering Principles, Career Journey, Contact
- Fully responsive, mobile-first
- SEO optimized (metadata, Open Graph, sitemap, robots)
- Accessibility-friendly (semantic HTML, ARIA, focus states, reduced-motion support)
- Loading, error, and not-found states
- Type-safe throughout

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint
```

## Customization

- **Content:** edit files in `src/content/` (`profile.ts`, `experience.ts`, `projects.ts`, `stack.ts`).
- **Resume:** replace `public/resume.pdf` with your real CV.
- **Theme tokens / brand color:** `src/app/globals.css`.
