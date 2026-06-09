"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import * as React from "react";
import { Section } from "@/components/atoms/section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { profile, socialLinks } from "@/content/profile";

export function Contact() {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section id="contact" className="pb-12">
      <Reveal className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/50 p-8 sm:p-12">
        <div className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-brand/20 blur-[100px]" />

        <div className="relative flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/50 px-3 py-1 text-xs tracking-wide text-muted-foreground uppercase">
            <span className="size-1.5 rounded-full bg-brand" />
            Contact
          </span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s build something <span className="text-gradient-brand">exceptional</span>
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            {profile.availability}. Whether it&apos;s a product, a design system, or
            a mobile app — I&apos;d love to hear about it.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="h-11 px-5">
              <a href={`mailto:${profile.email}`}>
                Email me
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 px-5"
              onClick={copyEmail}
            >
              {copied ? (
                <>
                  <Check className="size-4 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  {profile.email}
                </>
              )}
            </Button>
          </div>

          <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                whileHover={{ y: -3 }}
                className="card-hover group flex items-center gap-3 rounded-xl border border-border/60 bg-background/50 p-4 text-left"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border/70 bg-card text-brand">
                  <link.icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-foreground">
                    {link.label}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {link.handle}
                  </span>
                </span>
                <ArrowUpRight className="ml-auto size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </motion.a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
