import { services } from "../data";
import Heading from "./Heading";
import Parallax from "./Parallax";
import ServicesGlobe from "./ServicesGlobe";
import ServiceVisual from "./ServiceVisual";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-transparent via-base-200/50 to-transparent py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <ServicesGlobe className="absolute -right-24 top-10 h-[420px] w-[420px] opacity-40 md:-right-10 md:h-[600px] md:w-[600px] md:opacity-90 lg:right-0" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <Heading label="Services" title="What I can build" accent="for your business." />
        <ul className="grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.title} className={i === 0 ? "sm:col-span-2" : undefined}>
              <Reveal delay={i * 0.12} className="h-full">
              <Parallax speed={i % 2 ? 60 : 20} className="spot glow-border group h-full rounded-box border border-base-content/10 bg-base-200 p-6 md:p-8">
              <ServiceVisual kind={s.visual} />
              <div className="mt-6 flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-2xl text-primary transition-transform duration-500 group-hover:rotate-12">
                  {s.icon}
                </span>
                <span className="hud text-base-content/30">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 max-w-md text-base-content/65">{s.text}</p>
              </Parallax>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
