import { Section } from "@/components/atoms/section";
import { SectionHeading } from "@/components/atoms/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { profile } from "@/content/profile";
import { Compass, Layers, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Compass,
    title: "Design-rooted",
    description: "Started in UI design — I sweat the details users feel.",
  },
  {
    icon: Layers,
    title: "Architecture-minded",
    description: "I build component systems that scale with the team.",
  },
  {
    icon: Rocket,
    title: "Product-driven",
    description: "I care about outcomes, not just shipping features.",
  },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="From design intent to engineering impact"
        description="A short story of how I got here — and what I optimize for now."
      />

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="flex flex-col gap-5">
          {profile.about.map((paragraph, i) => (
            <p
              key={i}
              className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-4">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="card-hover flex items-start gap-4 rounded-xl border border-border/60 bg-card/50 p-5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border/70 bg-brand-muted text-brand">
                <h.icon className="size-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {h.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {h.description}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
