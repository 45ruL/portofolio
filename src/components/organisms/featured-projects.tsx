"use client";

import { Section } from "@/components/atoms/section";
import { SectionHeading } from "@/components/atoms/section-heading";
import { StaggerGroup, staggerItem } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/molecules/project-card";
import { projects } from "@/content/projects";
import { motion } from "framer-motion";

const MotionWrap = motion.div;

export function FeaturedProjects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work, from enterprise to mobile"
        description="A mix of ERP platforms, consumer apps, and mobile products — each with a real problem, a deliberate solution, and a measurable outcome."
      />

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <MotionWrap key={project.slug} variants={staggerItem} className="flex">
            <ProjectCard project={project} className="w-full" />
          </MotionWrap>
        ))}
      </StaggerGroup>
    </Section>
  );
}
