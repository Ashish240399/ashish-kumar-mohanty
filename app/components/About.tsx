"use client";
/* eslint-disable @next/next/no-img-element */
import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { experience, profile, stack } from "../data";
import Heading from "./Heading";
import Parallax from "./Parallax";
import AboutOrbits from "./AboutOrbits";

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}</span>;
}

export default function About() {
  const years = 2026 - profile.since; // shortcut: fixed year, prerender forbids new Date(); bump yearly
  const stats = [
    { n: profile.repos, l: "Public repos" },
    { n: years, l: "Years shipping", plus: true },
    { n: stack.length, l: "Tools in daily use" },
  ];
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-base-200/40 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Parallax speed={60} className="relative mx-auto w-full max-w-sm">
          <AboutOrbits className="absolute -inset-20 md:-inset-28" />
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/25 via-accent/10 to-secondary/25 blur-2xl" />
          <div className="glow-border relative overflow-hidden rounded-[2rem] border border-base-content/10 bg-base-200 p-3">
            <img
              src="https://avatars.githubusercontent.com/u/97455745?v=4"
              alt="Ashish Kumar Mohanty"
              width={460}
              height={460}
              className="aspect-square w-full rounded-[1.5rem] object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="flex items-center justify-between px-2 pb-1 pt-4">
              <div>
                <p className="font-semibold">{profile.name}</p>
                <p className="text-sm text-base-content/50">
                  {profile.role} · {profile.company}
                </p>
              </div>
              <span className="badge badge-primary badge-outline">Available</span>
            </div>
          </div>
        </Parallax>

        <div>
          <Heading label="About" title="A developer who cares about" accent="the whole product." />
          <div className="space-y-4 text-lg text-base-content/70">
            <p>
              I&apos;ve been building for the web since {profile.since}, starting with the MERN stack and moving into TypeScript,
              Next.js and Go. Today I&apos;m a full-stack developer at {profile.company} in Bengaluru, after nearly two years at SkyServe.
            </p>
            <p>
              Clients get one person who handles the interface, the API and the deploy. Clean code, clear updates, and a product that
              still works after launch.
            </p>
          </div>
          <ol className="mt-8 border-l border-base-content/10" aria-label="Experience">
            {experience.map((e) => (
              <li key={e.company} className="relative pb-5 pl-6 last:pb-0">
                <span
                  className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${e.now ? "bg-primary shadow-[0_0_12px_var(--color-primary)]" : "bg-base-content/30"}`}
                />
                <p className="font-medium">
                  {e.role} <span className="text-base-content/50">· {e.company}</span>
                </p>
                <p className="hud mt-1 text-base-content/40">{e.when}</p>
              </li>
            ))}
          </ol>
          <dl className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.l} className="rounded-box border border-base-content/10 bg-base-200 p-5">
                <dd className="text-4xl font-semibold tracking-tight">
                  <Count to={s.n} />
                  {s.plus && "+"}
                </dd>
                <dt className="hud mt-2 text-base-content/50">{s.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
