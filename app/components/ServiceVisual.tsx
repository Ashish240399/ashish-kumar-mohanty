// Small looping illustrations for the Services and Process cards, so each shows what it means. Pure SVG/CSS, no JS.
// Base styles are the finished state; the keyframes in globals.css animate into it, so reduced motion shows it still.

export type VisualKind = "agent" | "dashboard" | "site" | "api" | "speed" | "call" | "design" | "build" | "launch";

function Agent() {
  // a question goes in, the agent fans out to its tools, an answer comes back
  const tools = [
    { y: 14, label: "RAG docs" },
    { y: 61, label: "CRM API" },
    { y: 108, label: "Memory" },
  ];
  const card = "fill-base-100 stroke-[color:var(--color-base-content)] [stroke-opacity:0.15]";
  const text = "fill-[color:var(--color-base-content)] text-[12px]";
  const toTool = (y: number) => `M232,75 L300,${y + 14}`;
  return (
    <svg viewBox="0 0 420 150" className="h-full w-full p-2" role="img" aria-label="An AI agent calling document search, an API and memory to answer a question">
      <defs>
        <radialGradient id="agentGlow">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.06" />
        </radialGradient>
      </defs>
      <rect x="4" y="52" width="116" height="46" rx="10" className={card} />
      <text x="62" y="72" textAnchor="middle" className={text}>&ldquo;Refund #4821?&rdquo;</text>
      <text x="62" y="88" textAnchor="middle" className="fill-[color:var(--color-primary)] text-[10px]">user</text>

      <path d="M120,75 L168,75" stroke="var(--color-primary)" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <circle cx="200" cy="75" r="32" fill="url(#agentGlow)" stroke="var(--color-primary)" strokeOpacity="0.5" />
      <text x="200" y="73" textAnchor="middle" className="fill-[color:var(--color-primary)] text-[13px] font-semibold">Agent</text>
      <text x="200" y="88" textAnchor="middle" className={text} opacity="0.6">LLM</text>

      {tools.map((t, i) => (
        <g key={t.label}>
          <path d={toTool(t.y)} stroke="var(--color-accent)" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
          <rect x="300" y={t.y} width="112" height="28" rx="8" className={card} />
          <text x="356" y={t.y + 18} textAnchor="middle" className={text}>{t.label}</text>
          <circle r="3.4" className="svc-pulse" fill="var(--color-accent)">
            <animateMotion dur="1.3s" begin={`${0.5 + i * 0.25}s`} repeatCount="indefinite" path={toTool(t.y)} />
          </circle>
        </g>
      ))}
      <circle r="3.6" className="svc-pulse" fill="var(--color-primary)">
        <animateMotion dur="1.1s" repeatCount="indefinite" path="M120,75 L168,75" />
      </circle>
      <text x="62" y="124" textAnchor="middle" className="svc-appear fill-[color:var(--color-secondary)] text-[11px]">
        ✓ answered with sources
      </text>
    </svg>
  );
}

function Dashboard() {
  const bars = [38, 62, 48, 80, 66, 92];
  return (
    <div className="relative flex h-full items-end gap-2 px-4 pb-4 pt-8">
      <span className="hud absolute left-4 top-3 text-base-content/40">MRR</span>
      <span className="absolute right-4 top-3 text-sm font-semibold text-primary">+38%</span>
      {bars.map((h, i) => (
        <span
          key={i}
          className="svc-bar flex-1 origin-bottom rounded-t-md bg-gradient-to-t from-primary/30 to-primary"
          style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }}
        />
      ))}
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-4 bottom-4 top-8 h-[calc(100%-3rem)] w-[calc(100%-2rem)]">
        <polyline
          className="svc-line"
          points="0,30 20,24 40,27 60,14 80,17 100,4"
          fill="none"
          stroke="var(--color-secondary)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
        />
      </svg>
    </div>
  );
}

function Site() {
  return (
    <div className="flex h-full gap-4 p-4">
      <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-base-content/10 bg-base-100">
        <div className="flex items-center gap-1 border-b border-base-content/10 px-2 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-error/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-warning/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-success/70" />
          <span className="ml-2 h-1.5 w-16 rounded-full bg-base-content/10" />
        </div>
        <div className="flex flex-1 flex-col gap-1.5 p-2.5">
          <span className="svc-skel h-3 w-3/4 rounded" />
          <span className="svc-skel h-2 w-1/2 rounded" style={{ animationDelay: "0.15s" }} />
          <div className="mt-auto grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="svc-skel h-6 rounded" style={{ animationDelay: `${0.3 + i * 0.1}s` }} />
            ))}
          </div>
        </div>
      </div>
      <div className="relative grid w-24 place-items-center">
        <svg viewBox="0 0 40 40" className="h-20 w-20 -rotate-90">
          <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="3.5" />
          <circle className="svc-ring" cx="20" cy="20" r="16" fill="none" stroke="var(--color-primary)" strokeWidth="3.5" strokeLinecap="round" pathLength={1} />
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center leading-none">
          <span className="text-xl font-semibold text-primary">100</span>
          <span className="hud mt-1 text-[0.55rem] text-base-content/40">Perf</span>
        </div>
      </div>
    </div>
  );
}

function Api() {
  const node = "fill-base-100 stroke-[color:var(--color-base-content)] [stroke-opacity:0.15]";
  const routes = ["M54,50 L126,50", "M174,50 L246,26", "M174,50 L246,74"];
  return (
    <svg viewBox="0 0 300 100" className="h-full w-full p-3" role="img" aria-label="Requests flowing from client through the API to cache and database">
      {routes.map((d) => (
        <path key={d} d={d} stroke="var(--color-primary)" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      ))}
      {[
        [6, 36, "Client"],
        [126, 36, "API"],
        [246, 12, "Redis"],
        [246, 60, "SQL"],
      ].map(([x, y, label]) => (
        <g key={label as string}>
          <rect x={x as number} y={y as number} width="48" height="28" rx="7" className={node} />
          <text x={(x as number) + 24} y={(y as number) + 18} textAnchor="middle" className="fill-[color:var(--color-base-content)] text-[10px]">
            {label}
          </text>
        </g>
      ))}
      {routes.map((d, i) => (
        <circle key={`p${d}`} r="3.2" className="svc-pulse" fill={i ? "var(--color-secondary)" : "var(--color-primary)"}>
          <animateMotion dur={i ? "1.6s" : "1.2s"} begin={`${i * 0.4}s`} repeatCount="indefinite" path={d} />
        </circle>
      ))}
      <text x="150" y="96" textAnchor="middle" className="hud fill-[color:var(--color-primary)] text-[8px]">
        p95 · 42 ms
      </text>
    </svg>
  );
}

function Speed() {
  const rows = [
    { label: "Before", value: "4.2 s", w: "92%", cls: "from-error/60 to-warning/80" },
    { label: "After", value: "0.8 s", w: "22%", cls: "from-primary/50 to-primary" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-4 px-5">
      <span className="hud text-base-content/40">Page load time</span>
      {rows.map((r, i) => (
        <div key={r.label} className="flex items-center gap-3">
          <span className="w-12 text-xs text-base-content/50">{r.label}</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-base-content/5">
            <span className={`svc-fill block h-full rounded-full bg-gradient-to-r ${r.cls}`} style={{ width: r.w, animationDelay: `${i * 0.6}s` }} />
          </div>
          <span className={`w-10 text-right text-sm font-semibold ${i ? "text-primary" : "text-warning"}`}>{r.value}</span>
        </div>
      ))}
    </div>
  );
}

function Call() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-4">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-error opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-error" />
        </span>
        <span className="hud text-base-content/50">Discovery call</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/20 text-xs font-semibold text-primary">You</span>
        <div className="flex h-8 flex-1 items-center gap-[3px]">
          {Array.from({ length: 22 }, (_, i) => (
            <span
              key={i}
              className="svc-wave w-full rounded-full bg-gradient-to-t from-primary/40 to-accent"
              style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${(i % 7) * 0.12}s` }}
            />
          ))}
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary/20 text-xs font-semibold text-secondary">AK</span>
      </div>
    </div>
  );
}

function Design() {
  const boxes = [
    { x: 8, y: 8, width: 84, height: 22 },
    { x: 8, y: 36, width: 40, height: 34 },
    { x: 52, y: 36, width: 40, height: 34 },
  ];
  return (
    <svg viewBox="0 0 100 78" className="h-full w-full p-3" role="img" aria-label="Wireframe being drawn">
      {boxes.map((b, i) => (
        <rect
          key={i}
          {...b}
          rx="3"
          pathLength={1}
          className="svc-draw"
          fill="none"
          stroke={i ? "var(--color-accent)" : "var(--color-primary)"}
          strokeWidth="0.8"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
      <path d="M0,0 L0,9 L2.6,6.6 L4.6,10.4 L6,9.7 L4,6 L7.4,6 Z" fill="white" className="svc-pulse">
        <animateMotion dur="3.6s" repeatCount="indefinite" path="M10,10 L90,28 L48,68 L90,68 L10,10" />
      </path>
    </svg>
  );
}

function Build() {
  const lines = [
    { w: "55%", c: "bg-accent/70", indent: 0 },
    { w: "70%", c: "bg-primary/70", indent: 1 },
    { w: "45%", c: "bg-secondary/70", indent: 2 },
    { w: "60%", c: "bg-primary/50", indent: 1 },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-2 px-4 font-mono">
      {lines.map((l, i) => (
        <div key={i} className="flex items-center gap-2" style={{ paddingLeft: `${l.indent * 12}px` }}>
          <span className="w-3 text-[9px] text-base-content/30">{i + 1}</span>
          <span className={`svc-fill block h-2 rounded-full ${l.c}`} style={{ width: l.w, animationDelay: `${i * 0.35}s` }} />
        </div>
      ))}
      <span className="svc-appear mt-1 text-[10px] text-primary" style={{ animationDelay: "1.6s" }}>
        ✓ pushed to preview
      </span>
    </div>
  );
}

function Launch() {
  const stages = ["Build", "Test", "Deploy"];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-3">
      <div className="flex w-full items-center">
        {stages.map((s, i) => (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <span className="svc-stage rounded-full border px-2 py-1 text-[10px]" style={{ animationDelay: `${i * 0.6}s` }}>
              {s}
            </span>
            {i < stages.length - 1 && <span className="mx-1 h-px flex-1 bg-base-content/15" />}
          </div>
        ))}
      </div>
      <span className="svc-live rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-content">● Live</span>
    </div>
  );
}

const visuals = { agent: Agent, dashboard: Dashboard, site: Site, api: Api, speed: Speed, call: Call, design: Design, build: Build, launch: Launch };

export default function ServiceVisual({ kind }: { kind: VisualKind }) {
  const V = visuals[kind];
  return (
    <div className="h-40 overflow-hidden rounded-xl border border-base-content/10 bg-base-100/60">
      <V />
    </div>
  );
}
