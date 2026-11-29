/* eslint-disable @next/next/no-img-element */
import { certs } from "../data";
import Heading from "./Heading";
import Parallax from "./Parallax";
import TiltCard from "./TiltCard";

export default function Certs() {
  return (
    <section id="certifications" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-32">
      <Heading label="Certifications" title="Certified by NVIDIA in" accent="agentic AI and RAG." />
      <ul className="grid gap-8 md:grid-cols-2">
        {certs.map((c, i) => (
          <li key={c.verify}>
            <Parallax speed={i % 2 ? 70 : 25} className="h-full">
            <TiltCard className="group flex flex-col overflow-hidden rounded-box border border-base-content/10 bg-base-200">
            <a href={c.pdf} target="_blank" rel="noreferrer" className="block overflow-hidden bg-white p-4" aria-label={`Open the ${c.title} certificate`}>
              <img
                src={c.image}
                alt={`NVIDIA Certificate of Competency: ${c.title}`}
                width={900}
                height={844}
                loading="lazy"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </a>
            <div className="flex flex-1 flex-col p-6">
              <p className="hud text-primary">
                {c.issuer} · {c.date}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{c.title}</h3>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a href={c.verify} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm rounded-full px-5">
                  Verify on NVIDIA ↗
                </a>
                <a href={c.pdf} target="_blank" rel="noreferrer" className="btn btn-sm rounded-full border-base-content/15 bg-base-300 px-5">
                  View certificate (PDF)
                </a>
              </div>
            </div>
            </TiltCard>
            </Parallax>
          </li>
        ))}
      </ul>
    </section>
  );
}
