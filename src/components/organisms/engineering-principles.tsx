"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/atoms/section";
import { SectionHeading } from "@/components/atoms/section-heading";
import { StaggerGroup, staggerItem } from "@/components/motion/reveal";
import { principles } from "@/content/stack";

export function EngineeringPrinciples() {
  return (
    <Section id="principles">
      <SectionHeading
        eyebrow="Principles"
        title="How I approach engineering"
        description="The values that guide the code I write and the systems I design."
      />

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((principle) => (
          <motion.div
            key={principle.title}
            variants={staggerItem}
            className="card-hover group relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-6"
          >
            <div className="absolute -top-12 -right-12 size-32 rounded-full bg-brand/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
            <span className="grid size-11 place-items-center rounded-xl border border-border/70 bg-background/60 text-brand">
              <principle.icon className="size-5" />
            </span>
            <h3 className="mt-5 text-base font-semibold text-foreground">
              {principle.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {principle.description}
            </p>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}
