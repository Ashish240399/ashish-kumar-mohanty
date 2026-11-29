import { projects, profile } from "../data";
import Heading from "./Heading";

function Terminal({ name, lines, big }: { name: string; lines: string[]; big: boolean }) {
  const file = name.toLowerCase().replace(/[^a-z]+/g, "-") + (big ? ".log" : ".sh");
  return (
    <div className="overflow-hidden rounded-xl border border-base-content/10 bg-base-100">
      <div className="flex items-center gap-2 border-b border-base-content/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-2 font-mono text-xs text-base-content/40">{file}</span>
      </div>
      <pre className={`px-4 py-4 font-mono text-[12.5px] leading-6 ${big ? "min-h-[180px]" : "min-h-[150px]"}`}>
        {lines.map((l, i) => (
          <div
            key={i}
            className={`code-line ${l.startsWith("→") || l.startsWith("✓") ? "text-primary" : l.includes("✗") || l.includes("503") ? "text-secondary" : "text-base-content/80"}`}
            style={{ "--i": i } as React.CSSProperties}
          >
            {l || " "}
          </div>
        ))}
        <span className="caret" />
      </pre>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Heading label="Selected work" title="Products I've built," accent="end to end." />
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost mb-12 self-start rounded-full border border-base-content/15 md:mb-16 md:self-auto">
          All {profile.repos} repos on GitHub ↗
        </a>
      </div>

      <ul className="grid gap-5 md:grid-cols-6">
        {projects.map((p, i) => {
          const big = i < 2;
          return (
            <li
              key={p.name}
              className={`spot group flex flex-col gap-5 rounded-box border border-base-content/10 bg-base-200 p-5 md:p-6 ${
                big ? "md:col-span-3" : "md:col-span-3 lg:col-span-2"
              }`}
            >
              <Terminal name={p.name} lines={p.code} big={big} />
              <div className="flex flex-1 flex-col">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className={`${big ? "text-2xl" : "text-xl"} font-semibold tracking-tight`}>{p.name}</h3>
                  <span className="hud text-base-content/40">{p.year}</span>
                </div>
                <p className="mt-1 text-sm text-primary">{p.tag}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-base-content/65">{p.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
                  {p.stack.map((s) => (
                    <li key={s} className="badge badge-sm border-base-content/10 bg-base-300 text-base-content/70">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-2 pt-5">
                  <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-sm rounded-full border-base-content/15 bg-base-300">
                    View code ↗
                  </a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary rounded-full">
                      Open live site ↗
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
