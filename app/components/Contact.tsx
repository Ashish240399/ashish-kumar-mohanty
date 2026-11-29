import { profile } from "../data";
import CopyEmail from "./CopyEmail";
import ContactWave from "./ContactWave";

const socials = [
  ["GitHub", profile.github],
  ["LinkedIn", profile.linkedin],
  ["X / Twitter", profile.twitter],
  ["HackerRank", profile.hackerrank],
];

export default function Contact() {
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent("New project enquiry")}`;
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-28 md:py-40">
      <div className="grid-ground absolute inset-0" />
      <ContactWave />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="relative mx-auto max-w-5xl px-6 text-center md:px-10">
        <p className="hud mb-6 text-primary">Contact</p>
        <h2 className="text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.95] tracking-tight">
          Have a product <br />
          <span className="text-gradient font-[family-name:var(--font-serif)] font-normal italic">to build?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-base-content/70">
          Tell me what you&apos;re building, who it&apos;s for and when you need it. I&apos;ll come back with a plan and a quote.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={mail} className="btn btn-primary btn-lg rounded-full px-8">
            Email me about your project →
          </a>
          <CopyEmail email={profile.email} />
        </div>
        <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-2 text-base-content/60">
          {socials.map(([l, h]) => (
            <li key={l}>
              <a href={h} target="_blank" rel="noreferrer" className="draw-link inline-flex min-h-11 items-center hover:text-base-content">
                {l} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
