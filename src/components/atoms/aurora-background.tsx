"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AuroraBackground() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-[0.35]" />
      <motion.div
        className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]"
        animate={
          reduce
            ? undefined
            : { x: [-60, 60, -60], y: [-20, 30, -20], opacity: [0.5, 0.7, 0.5] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full bg-sky-500/10 blur-[130px]"
        animate={
          reduce ? undefined : { x: [0, -50, 0], y: [0, 40, 0], opacity: [0.4, 0.6, 0.4] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 -left-32 h-[30rem] w-[30rem] rounded-full bg-fuchsia-500/10 blur-[130px]"
        animate={
          reduce ? undefined : { x: [0, 50, 0], y: [0, -30, 0], opacity: [0.35, 0.55, 0.35] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
