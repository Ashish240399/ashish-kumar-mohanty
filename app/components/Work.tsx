"use client";
import { useEffect, useRef } from "react";
import { projects, type Project } from "../data";
import Heading from "./Heading";
import Parallax from "./Parallax";

const host = (u: string) => new URL(u).host;

// Muted preview that plays only while on screen, so four videos never stream at once.
function Preview({ p }: { p: Project }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="spot group overflow-hidden rounded-box border border-base-content/10 bg-base-200 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-base-content/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="mx-auto truncate rounded-full bg-base-300 px-4 py-1 font-mono text-xs text-base-content/50">{host(p.live)}</span>
      </div>
      <video
        ref={ref}
        src={p.clip}
        poster={p.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${p.name} in use`}
        className="aspect-[16/10] w-full bg-base-300 object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
      />
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-32">
      <Heading label="Selected work" title="Four products, live," accent="see them in action." />

      <ol className="flex flex-col gap-24 md:gap-32">
        {projects.map((p, i) => (
          <li key={p.name} className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <Parallax speed={70} className={i % 2 ? "lg:order-2" : ""}>
              <Preview p={p} />
            </Parallax>
            <div>
              <p className="hud flex items-center gap-3 text-primary">
                <span className="text-base-content/30">0{i + 1}</span>
                {p.tag}
              </p>
              <h3 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-none tracking-tight">{p.name}</h3>
              <p className="mt-5 text-lg leading-relaxed text-base-content/70">{p.blurb}</p>
              <ul className="mt-6 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-base-content/80">
                    <span className="mt-0.5 text-primary" aria-hidden>
                      ✓
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s} className="badge border-base-content/10 bg-base-300 text-base-content/70">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary rounded-full px-6">
                  Open live app ↗
                </a>
                {p.guide && (
                  <a href={p.guide} target="_blank" rel="noreferrer" className="btn rounded-full border-base-content/15 bg-base-300 px-6">
                    Usage guide (PDF)
                  </a>
                )}
                <span className="text-sm text-base-content/40">{p.liveNote}</span>
              </div>
            </div>
          </li>
        ))}
      </ol>

    </section>
  );
}
