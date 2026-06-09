"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Check } from "lucide-react";
import { Section } from "@/components/atoms/section";
import { SectionHeading } from "@/components/atoms/section-heading";
import { TechChip } from "@/components/atoms/tech-chip";
import { experience } from "@/content/experience";

export function ExperienceTimeline() {
  const reduce = useReducedMotion();

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="A timeline of building and shipping"
        description="Roles where I grew from designing interfaces to engineering products end to end."
      />

      <div className="relative mt-14 pl-8 sm:pl-10">
        <div className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-brand/60 via-border to-transparent sm:left-[15px]" />

        <ol className="flex flex-col gap-10">
          {experience.map((item, index) => (
            <motion.li
              key={`${item.company}-${index}`}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative"
            >
              <span className="absolute top-1 -left-8 grid size-6 place-items-center rounded-full border border-border bg-card sm:-left-10 sm:size-7">
                <span className="size-2 rounded-full bg-brand" />
              </span>

              <div className="card-hover rounded-2xl border border-border/60 bg-card/50 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-lg border border-border/70 bg-background/60 text-brand">
                      <Briefcase className="size-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        {item.role}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.company}
                      </p>
                    </div>
                  </div>
                  <span
                    className={
                      item.current
                        ? "inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300"
                        : "inline-flex items-center rounded-full border border-border/70 bg-background/50 px-2.5 py-1 text-xs text-muted-foreground"
                    }
                  >
                    {item.current && (
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                    )}
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                <ul className="mt-4 grid gap-2">
                  {item.responsibilities.map((r) => (
                    <li
                      key={r}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <TechChip key={tech} label={tech} />
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
