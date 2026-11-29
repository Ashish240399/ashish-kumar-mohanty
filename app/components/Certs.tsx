/* eslint-disable @next/next/no-img-element */
import { certs } from "../data";
import Heading from "./Heading";
import Parallax from "./Parallax";
import TiltCard from "./TiltCard";

export default function Certs() {
  return (
    <section id="certifications" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:px-10 md:py-24">
      <Heading label="Certifications" title="Certified by NVIDIA in" accent="agentic AI and RAG." />
      <ul className="grid gap-6 lg:grid-cols-2">
        {certs.map((c, i) => (
          <li key={c.verify}>
            <Parallax speed={i % 2 ? 40 : 15} className="h-full">
              <TiltCard className="glow-border group flex h-full items-center gap-5 rounded-box border border-base-content/10 bg-base-200 p-4 sm:p-5">
                {/* small thumbnail; the full certificate is one click away */}
                <a
                  href={c.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-float relative block w-28 shrink-0 rounded-lg bg-white p-1.5 shadow-xl shadow-black/40 sm:w-40"
                  style={{ animationDelay: `${i * -2.5}s` }}
                  aria-label={`Open the ${c.title} certificate`}
                >
                  <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
                    <span className="cert-shine absolute inset-y-0 -left-1/2 w-1/2" style={{ animationDelay: `${i * 1.6}s` }} />
                  </span>
                  <img
                    src={c.image}
                    alt={`NVIDIA Certificate of Competency: ${c.title}`}
                    width={900}
                    height={844}
                    loading="lazy"
                    className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </a>
                <div className="min-w-0 flex-1">
                  <p className="hud text-primary">
                    {c.issuer} · {c.date}
                  </p>
                  <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight sm:text-lg">{c.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={c.verify} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm rounded-full px-4">
                      Verify ↗
                    </a>
                    <a href={c.pdf} target="_blank" rel="noreferrer" className="btn btn-sm rounded-full border-base-content/15 bg-base-300 px-4">
                      PDF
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
