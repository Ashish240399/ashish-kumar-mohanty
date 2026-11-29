"use client";
import { motion } from "motion/react";

export default function Heading({ label, title, accent }: { label: string; title: string; accent?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className="mb-12 max-w-3xl md:mb-16"
    >
      <p className="hud mb-4 text-primary">{label}</p>
      <h2 className="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.02] tracking-tight">
        {title}{" "}
        {accent && <span className="text-gradient font-[family-name:var(--font-serif)] font-normal italic">{accent}</span>}
      </h2>
    </motion.div>
  );
}
