"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { stack } from "../data";
import AboutOrbits from "./AboutOrbits";

// Tech logos circling a glowing core on two tilted rings. Each chip's size, opacity and stacking follow its depth,
// so the flat DOM reads as 3D while logos stay crisp. Pauses off screen and on hover; still under reduced motion.
const rings = [
  { items: stack.slice(0, 7), r: 0.27, speed: 0.3 },
  { items: stack.slice(7), r: 0.43, speed: -0.18 },
];

export default function SkillsOrbit() {
  const box = useRef<HTMLDivElement>(null);
  const chips = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = false, paused = false, t = 0, last = 0;

    const place = () => {
      const size = el.clientWidth;
      let k = 0;
      rings.forEach((ring, ri) => {
        ring.items.forEach((_, i) => {
          const a = t * ring.speed + (i / ring.items.length) * Math.PI * 2 + ri * 0.4;
          const x = Math.cos(a) * ring.r * size;
          const z = Math.sin(a); // -1 back .. 1 front
          const y = z * ring.r * size * 0.55 - x * 0.12; // tilted ellipse
          const depth = (z + 1) / 2;
          const chip = chips.current[k++];
          if (!chip) return;
          chip.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.68 + depth * 0.42).toFixed(3)})`;
          chip.style.opacity = (0.35 + depth * 0.65).toFixed(2);
          chip.style.zIndex = String(z > 0 ? 20 : 1);
        });
      });
    };

    const loop = (now: number) => {
      if (!paused) t += Math.min((now - last) / 1000, 0.05);
      last = now;
      place();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    place();
    if (reduce) return;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(el);
    const enter = () => (paused = true), leave = () => (paused = false);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  let k = 0;
  return (
    <div ref={box} className="relative aspect-square w-full">
      <AboutOrbits className="pointer-events-none absolute -inset-10 opacity-70" />
      {/* core */}
      <div className="absolute left-1/2 top-1/2 z-10 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 shadow-[0_0_80px_-10px_var(--color-primary)] ring-1 ring-primary/40 backdrop-blur md:h-28 md:w-28">
        <span className="font-mono text-3xl font-semibold text-primary">&lt;/&gt;</span>
      </div>
      <ul aria-label="Tools I use" className="absolute inset-0">
        {rings.flatMap((ring) =>
          ring.items.map((s) => {
            const idx = k++;
            return (
              <li
                key={s.name}
                ref={(n) => {
                  chips.current[idx] = n;
                }}
                title={s.name}
                className="absolute left-1/2 top-1/2 grid h-11 w-11 place-items-center rounded-full border border-base-content/10 bg-base-200/90 shadow-lg shadow-black/40 backdrop-blur will-change-transform md:h-14 md:w-14"
              >
                <img src={s.icon} alt="" width={28} height={28} className={`h-6 w-6 md:h-7 md:w-7 ${s.invert ? "invert" : ""}`} />
                <span className="sr-only">{s.name}</span>
              </li>
            );
          }),
        )}
      </ul>
    </div>
  );
}
