"use client";
import { motion } from "motion/react";
import { steps } from "../data";
import Heading from "./Heading";
import ServiceVisual from "./ServiceVisual";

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
        {/* a spark that keeps travelling along the timeline */}
        <span className="svc-spark absolute top-[19px] hidden h-[7px] w-16 rounded-full bg-gradient-to-r from-transparent via-white to-transparent blur-[1px] lg:block" />
        <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <motion.li
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ delay: 0.25 * i, duration: 0.6 }}
              className="spot group relative flex flex-col rounded-box border border-base-content/10 bg-base-200 p-5 lg:border-0 lg:bg-transparent lg:p-0"
            >
              <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-primary/40 bg-base-100 font-mono text-sm text-primary">
                {s.step}
              </span>
              <div className="mt-6 lg:transition-transform lg:duration-500 lg:group-hover:-translate-y-1">
                <ServiceVisual kind={s.visual} />
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-base-content/65">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
