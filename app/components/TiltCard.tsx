"use client";
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";

// A card that turns in 3D toward the pointer with a sliding sheen, and flips into place once when it first scrolls in.
// CSS 3D, not WebGL, so text stays sharp and links stay clickable.
export default function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 12).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <motion.div
      initial={reduce ? false : { rotateY: -75, rotateX: 8 }}
      whileInView={{ rotateY: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
      style={{ transformPerspective: 1400 }}
      className="h-full"
    >
      <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt relative h-full ${className}`}>
        {children}
        <span aria-hidden className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]" />
      </div>
    </motion.div>
  );
}
