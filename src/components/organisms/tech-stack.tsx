"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/atoms/section";
import { SectionHeading } from "@/components/atoms/section-heading";
import { StaggerGroup, staggerItem } from "@/components/motion/reveal";
import { techGroups } from "@/content/stack";

export function TechStack() {
  return (
    <Section id="stack">
      <SectionHeading
        eyebrow="Tech Stack"
        title="The tools I reach for"
        description="A focused toolkit across the React ecosystem — chosen for speed, type safety, and maintainability."
      />

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {techGroups.map((group) => (
          <motion.div
            key={group.title}
            variants={staggerItem}
            className="card-hover flex flex-col rounded-2xl border border-border/60 bg-card/50 p-6"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg border border-border/70 bg-brand-muted text-brand">
                <group.icon className="size-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {group.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {group.description}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-border/60 bg-background/50 px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:border-brand/50 hover:text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}
