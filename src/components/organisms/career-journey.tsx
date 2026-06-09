"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Section } from "@/components/atoms/section";
import { SectionHeading } from "@/components/atoms/section-heading";
import { journey } from "@/content/stack";

export function CareerJourney() {
  const reduce = useReducedMotion();

  return (
    <Section id="journey">
      <SectionHeading
        eyebrow="Career Journey"
        title="Growth, one role at a time"
        description="Every stage built on the last — design taught me empathy, mobile taught me craft, engineering tied it together."
        align="center"
      />

      <div className="mt-14 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:justify-center">
        {journey.map((stage, index) => (
          <div
            key={stage.title}
            className="flex flex-col items-center gap-4 lg:flex-row"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="card-hover relative w-full max-w-xs rounded-2xl border border-border/60 bg-card/50 p-5 text-center lg:w-56"
            >
              <span className="mx-auto grid size-11 place-items-center rounded-xl border border-border/70 bg-brand-muted text-brand">
                <stage.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {stage.title}
              </h3>
              <p className="mt-1 text-xs tracking-wide text-brand uppercase">
                {stage.period}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {stage.description}
              </p>
            </motion.div>

            {index < journey.length - 1 && (
              <motion.span
                initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.12 + 0.2 }}
                className="text-muted-foreground"
                aria-hidden
              >
                <ArrowDown className="size-5 lg:hidden" />
                <ArrowRight className="hidden size-5 lg:block" />
              </motion.span>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
