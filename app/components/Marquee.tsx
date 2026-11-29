/* eslint-disable @next/next/no-img-element */
import { stack } from "../data";

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...stack].reverse() : stack;
  return (
    <div className="marquee-wrap overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul className={`marquee gap-4 py-2 ${reverse ? "reverse" : ""}`}>
        {[...items, ...items].map((s, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex shrink-0 items-center gap-3 rounded-full border border-base-content/10 bg-base-200 px-5 py-3 transition-colors hover:border-primary/40"
          >
            <img src={s.icon} alt="" width={24} height={24} loading="lazy" className={`h-6 w-6 ${s.invert ? "invert" : ""}`} />
            <span className="text-sm font-medium">{s.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Tech stack" className="border-y border-base-content/5 py-10">
      <p className="hud mb-6 text-center text-base-content/40">The tools I build with</p>
      <div className="flex flex-col gap-3">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
