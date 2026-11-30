"use client";
/* eslint-disable @next/next/no-img-element */
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import ParticleField from "./ParticleField";
import { profile } from "../data";

const line1 = ["Full-stack", "developer", "for", "founders"];
const line2 = ["who", "need", "it"];

const word = {
  hidden: { opacity: 0, y: 40, filter: "blur(12px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.3 + i * 0.07, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const },
  }),
};

// What a project looks like from idea to production, typed out line by line on a loop (laptop and up).
const shipLines = [
  { c: "text-base-content/60", t: '$ ship --idea "your product"' },
  { c: "text-primary", t: "✓ UI      Next.js + Tailwind" },
  { c: "text-primary", t: "✓ API     Node.js / Go" },
  { c: "text-accent", t: "✓ AI      LangGraph agent + RAG" },
  { c: "text-primary", t: "✓ Deploy  Vercel, preview links" },
  { c: "text-secondary font-semibold", t: "→ Live in production" },
];

function ShipTerminal() {
  // lines typed so far; starts full so the server-rendered page and reduced-motion visitors see the whole run
  const [shown, setShown] = useState(shipLines.length);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    const id = setInterval(() => {
      tick = (tick + 1) % (shipLines.length + 5); // type each line, then hold the finished run for a few beats
      setShown(Math.min(tick, shipLines.length));
    }, 700);
    return () => clearInterval(id);
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="pointer-events-auto hidden w-[360px] overflow-hidden rounded-box border border-base-content/10 bg-base-200/70 shadow-2xl shadow-black/40 backdrop-blur-xl lg:block"
      aria-label="From idea to production: UI in Next.js, API in Node.js or Go, an AI agent, deployed on Vercel"
      role="img"
    >
      <div className="flex items-center gap-2 border-b border-base-content/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-2 font-mono text-xs text-base-content/40">~/your-product</span>
      </div>
      <pre className="min-h-[196px] px-5 py-4 font-mono text-[13px] leading-7">
        {shipLines.map((l, i) => (
          <div key={i} className={`whitespace-pre transition-opacity duration-200 ${l.c} ${i < shown ? "opacity-100" : "opacity-0"}`}>
            {l.t}
            {i === shown - 1 && <span className="caret" />}
          </div>
        ))}
      </pre>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // content lifts and fades faster than the particle layer, which sinks: depth as the hero leaves
  const contentY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -160]);
  const fade = useTransform(scrollYProgress, [0, 0.8], reduce ? [1, 1] : [1, 0]);
  const fieldY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 220]);
  return (
    <section ref={ref} className="relative min-h-[max(100svh,680px)] overflow-hidden cursor-crosshair" aria-label="Introduction">
      <div className="grid-ground absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[600px] rounded-full bg-secondary/10 blur-[120px]" />
      <motion.div style={{ y: fieldY }} className="absolute inset-0">
        <ParticleField />
      </motion.div>
      {/* fade the particles, grid and glows into the page so the hero has no hard bottom edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-base-100/70 to-base-100" />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="pointer-events-none relative mx-auto flex min-h-[max(100svh,680px)] max-w-7xl flex-col justify-between px-6 pb-12 pt-24 md:px-10 md:pb-16"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="hud flex justify-between text-base-content/50"
        >
          <span>{profile.location}</span>
          <span className="hidden sm:inline">Click anywhere · morph</span>
        </motion.div>

        {/* mt keeps room for the particle word between the label and the headline on short screens */}
        <div className="mt-28 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <h1 className="max-w-4xl text-[clamp(2.4rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-tight">
              {line1.map((w, i) => (
                <motion.span key={w} custom={i} variants={word} initial="hidden" animate="show" className="mr-[0.25em] inline-block">
                  {w}
                </motion.span>
              ))}
              <br className="hidden md:block" />
              {line2.map((w, i) => (
                <motion.span key={w} custom={i + 4} variants={word} initial="hidden" animate="show" className="mr-[0.25em] inline-block">
                  {w}
                </motion.span>
              ))}
              <motion.span
                custom={7}
                variants={word}
                initial="hidden"
                animate="show"
                className="text-gradient inline-block pr-2 font-[family-name:var(--font-serif)] font-normal italic"
              >
                shipped.
              </motion.span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="mt-7 flex max-w-2xl items-center gap-5"
            >
              {/* cut-out photo rising out of a glowing disc: the clip keeps the bottom round and lets the head clear the top */}
              <div className="relative h-20 w-20 shrink-0 md:h-24 md:w-24">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/60 via-accent/40 to-secondary/50 ring-1 ring-primary/40 shadow-[0_0_40px_-8px_var(--color-primary)]" />
                <img
                  src="/me.png"
                  alt={profile.name}
                  width={320}
                  height={320}
                  className="absolute bottom-0 left-1/2 h-[128%] w-auto max-w-none -translate-x-1/2 [clip-path:inset(-40%_0_0_0_round_0_0_9999px_9999px)]"
                />
              </div>
              <p className="text-lg text-base-content/70">
                I&apos;m Ashish, a full-stack developer at {profile.company}. I build SaaS apps, AI agents and APIs in React,
                Next.js, Node.js and Go, from the first screen to production.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.7 }}
              className="pointer-events-auto mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a href="#contact" className="btn btn-primary btn-lg rounded-full px-8">
                Start a project
                <span aria-hidden>→</span>
              </a>
              <a href="#work" className="btn btn-ghost btn-lg rounded-full border border-base-content/15 px-8 backdrop-blur">
                See my work
              </a>
            </motion.div>
          </div>
          <ShipTerminal />
        </div>
      </motion.div>
    </section>
  );
}
