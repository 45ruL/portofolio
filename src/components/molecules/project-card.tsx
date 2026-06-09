"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Cpu, Target, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { TechChip } from "@/components/atoms/tech-chip";
import type { Project } from "@/content/types";

const detailBlocks = (project: Project) => [
  { icon: Target, label: "Problem", body: project.problem },
  { icon: Wrench, label: "Solution", body: project.solution },
  { icon: Cpu, label: "Architecture", body: project.architecture },
];

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const panelId = `project-${project.slug}`;

  return (
    <article
      className={cn(
        "card-hover group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/50",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-br opacity-60",
          project.accent,
        )}
      />

      <div className="relative flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full border border-border/70 bg-background/60 px-2.5 py-1 text-xs text-muted-foreground">
            {project.category}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {project.year}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.overview}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <TechChip key={tech} label={tech} />
          ))}
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="overflow-hidden"
            >
              <div className="mt-5 flex flex-col gap-4 border-t border-border/60 pt-5">
                {detailBlocks(project).map((block) => (
                  <div key={block.label} className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border/70 bg-background/60 text-brand">
                      <block.icon className="size-4" />
                    </span>
                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-foreground uppercase">
                        {block.label}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {block.body}
                      </p>
                    </div>
                  </div>
                ))}

                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-foreground uppercase">
                    Outcomes
                  </h4>
                  <ul className="mt-2 grid gap-1.5">
                    {project.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
        >
          {open ? "Hide case study" : "View case study"}
          <ChevronDown
            className={cn(
              "size-4 transition-transform duration-300",
              open && "rotate-180",
            )}
          />
        </button>
      </div>
    </article>
  );
}
