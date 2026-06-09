"use client";

import { motion, useReducedMotion } from "framer-motion";

const line = (indent: number, content: React.ReactNode) => ({
  indent,
  content,
});

const tok = {
  key: "text-sky-300",
  str: "text-emerald-300",
  fn: "text-fuchsia-300",
  kw: "text-violet-300",
  punc: "text-muted-foreground",
};

const lines = [
  line(0, (
    <>
      <span className={tok.kw}>const</span>{" "}
      <span className="text-foreground">engineer</span>{" "}
      <span className={tok.punc}>=</span> <span className={tok.punc}>{"{"}</span>
    </>
  )),
  line(1, (
    <>
      <span className={tok.key}>name</span>
      <span className={tok.punc}>:</span>{" "}
      <span className={tok.str}>&quot;A Asrul&quot;</span>
      <span className={tok.punc}>,</span>
    </>
  )),
  line(1, (
    <>
      <span className={tok.key}>role</span>
      <span className={tok.punc}>:</span>{" "}
      <span className={tok.str}>&quot;Frontend Engineer&quot;</span>
      <span className={tok.punc}>,</span>
    </>
  )),
  line(1, (
    <>
      <span className={tok.key}>stack</span>
      <span className={tok.punc}>:</span> <span className={tok.punc}>[</span>
      <span className={tok.str}>&quot;React&quot;</span>
      <span className={tok.punc}>,</span>{" "}
      <span className={tok.str}>&quot;Next.js&quot;</span>
      <span className={tok.punc}>,</span>{" "}
      <span className={tok.str}>&quot;TS&quot;</span>
      <span className={tok.punc}>],</span>
    </>
  )),
  line(1, (
    <>
      <span className={tok.key}>focus</span>
      <span className={tok.punc}>:</span> <span className={tok.fn}>buildScalableUI</span>
      <span className={tok.punc}>(),</span>
    </>
  )),
  line(0, <span className={tok.punc}>{"};"}</span>),
];

export function CodeWindow() {
  const reduce = useReducedMotion();
  return (
    <div className="relative">
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="card-hover relative overflow-hidden rounded-2xl border border-border/70 bg-card/70 shadow-2xl shadow-black/40 backdrop-blur"
      >
        <div className="flex items-center gap-2 border-b border-border/60 bg-background/40 px-4 py-3">
          <span className="size-3 rounded-full bg-red-400/80" />
          <span className="size-3 rounded-full bg-amber-400/80" />
          <span className="size-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 font-mono text-xs text-muted-foreground">
            engineer.ts
          </span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
          <code className="block">
            {lines.map((l, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { opacity: 0, x: -8 }}
                animate={reduce ? undefined : { opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.4 }}
                className="flex"
              >
                <span className="mr-4 w-4 select-none text-right text-muted-foreground/40">
                  {i + 1}
                </span>
                <span style={{ paddingLeft: `${l.indent * 1.25}rem` }}>
                  {l.content}
                </span>
              </motion.span>
            ))}
          </code>
        </pre>
      </motion.div>

      <div className="absolute -right-4 -bottom-4 -z-10 h-full w-full rounded-2xl border border-brand/20 bg-brand/5" />
    </div>
  );
}
