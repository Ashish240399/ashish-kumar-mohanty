"use client";
import { motion } from "motion/react";
import { steps } from "../data";
import Heading from "./Heading";

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-32">
      <Heading label="Process" title="From first call to launch," accent="in four steps." />
      <div className="relative">
        <div className="absolute left-0 right-0 top-[22px] hidden h-px bg-base-content/10 lg:block" />
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-gradient-to-r from-primary via-accent to-secondary lg:block"
        />
        <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <motion.li
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ delay: 0.25 * i, duration: 0.6 }}
              className="relative"
            >
              <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-primary/40 bg-base-100 font-mono text-sm text-primary">
                {s.step}
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-base-content/65">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
