// All facts below come from the public GitHub profile github.com/Ashish240399 and its repos.
export const profile = {
  name: "Ashish Kumar Mohanty",
  role: "Full-stack developer",
  company: "NxtGen Cloud Technologies",
  location: "Bengaluru, India",
  email: "ashishkumarmohanty7797@gmail.com",
  github: "https://github.com/Ashish240399",
  linkedin: "https://linkedin.com/in/ashish-kumar-mohanty",
  twitter: "https://twitter.com/Ashish_k7797",
  hackerrank: "https://www.hackerrank.com/ashishkumarmoha2",
  repos: 51,
  since: 2022,
};

const dev = (p: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${p}`;

// From LinkedIn
export const experience = [
  { role: "Full Stack Developer", company: "NxtGen Cloud Technologies", when: "Aug 2024 – now", now: true },
  { role: "Software Developer", company: "SkyServe", when: "Sep 2022 – Jun 2024" },
  { role: "Full-stack web development", company: "Masai School", when: "Training" },
];

// NVIDIA Deep Learning Institute certificates; `verify` is NVIDIA's own public page for each
export const certs = [
  {
    title: "Building Agentic AI Applications with Large Language Models",
    issuer: "NVIDIA",
    date: "Nov 2026",
    image: "/certs/nvidia-agentic-ai.jpg",
    pdf: "/certs/nvidia-agentic-ai.pdf",
    verify: "https://learn.nvidia.com/certificates?id=xw787WZVSnCIfRfQai_roA",
  },
  {
    title: "Building RAG Agents with LLMs",
    issuer: "NVIDIA",
    date: "Nov 2026",
    image: "/certs/nvidia-rag-agents.jpg",
    pdf: "/certs/nvidia-rag-agents.pdf",
    verify: "https://learn.nvidia.com/certificates?id=RyYVngIsTwCzfjvKL7cq8A",
  },
];

export const stack = [
  { name: "React", icon: dev("react/react-original.svg") },
  { name: "Next.js", icon: dev("nextjs/nextjs-original.svg"), invert: true },
  { name: "TypeScript", icon: dev("typescript/typescript-original.svg") },
  { name: "Node.js", icon: dev("nodejs/nodejs-original.svg") },
  { name: "Express", icon: dev("express/express-original.svg"), invert: true },
  { name: "Go", icon: dev("go/go-original-wordmark.svg") },
  { name: "Tailwind", icon: dev("tailwindcss/tailwindcss-original.svg") },
  { name: "MongoDB", icon: dev("mongodb/mongodb-original.svg") },
  { name: "MySQL", icon: dev("mysql/mysql-original.svg") },
  { name: "PostgreSQL", icon: dev("postgresql/postgresql-original.svg") },
  { name: "Redis", icon: dev("redis/redis-original.svg") },
  { name: "Docker", icon: dev("docker/docker-original.svg") },
  { name: "AWS", icon: dev("amazonwebservices/amazonwebservices-original-wordmark.svg"), invert: true },
  { name: "Spring", icon: dev("spring/spring-original.svg") },
  { name: "Django", icon: dev("django/django-plain.svg"), invert: true },
  { name: "Python", icon: dev("python/python-original.svg") },
];

export type Project = {
  name: string;
  tag: string;
  blurb: string;
  points: string[];
  stack: string[];
  live: string;
  liveNote: string;
  clip: string; // short muted loop cut from the full demo
  poster: string;
  guide?: string;
};

export const projects: Project[] = [
  {
    name: "Agent Creator",
    tag: "Visual builder for AI agent flows",
    blurb:
      "Drag steps onto a canvas to build an AI agent, test it in a streamed chat, then ship it as an API, an embeddable chat widget or an MCP server.",
    points: [
      "Agent, LLM, condition, iteration and human-approval steps",
      "Document stores for RAG, custom HTTP tools and remote MCP tools",
      "API keys, rate limits, allowed domains and a TypeScript SDK",
      "Executions, tracing, evaluations, teams and SSO",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "Tailwind v4", "shadcn/ui"],
    live: "https://agent-creator-flow.vercel.app",
    liveNote: "Create a free account",
    clip: "/demos/agent-creator/clip.mp4",
    poster: "/demos/agent-creator/poster.jpg",
    guide: "/demos/agent-creator/guide.pdf",
  },
  {
    name: "Peoplix HR",
    tag: "Multi-tenant HR and payroll SaaS",
    blurb:
      "One deployment serves many companies. The platform owner onboards each company, assigns a plan and switches modules on or off, and every employee sees only what their company bought and their role allows.",
    points: [
      "Six roles: HR admin, manager, employee, finance, recruiter, platform owner",
      "Employees, leave approvals, payroll runs and hiring",
      "Plans and per-company module toggles",
      "One-click demo personas, no sign-up",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind v4", "shadcn/ui", "Zod"],
    live: "https://hr-platform-mauve-zeta.vercel.app",
    liveNote: "Pick a demo persona",
    clip: "/demos/peoplix/clip.mp4",
    poster: "/demos/peoplix/poster.jpg",
    guide: "/demos/peoplix/guide.pdf",
  },
  {
    name: "Campusly",
    tag: "School and learning management SaaS",
    blurb:
      "A multi-tenant LMS sold to schools module by module. Admins, teachers, students and parents each get a role-aware, mobile-friendly workspace.",
    points: [
      "Institution onboarding with use-case templates and plans",
      "Attendance, homework, classes and parent access",
      "One-field demo school with generated logins",
      "Module toggles that enforce plan limits",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Recharts"],
    live: "https://campusly-lms.vercel.app",
    liveNote: "Open demo, pick a persona",
    clip: "/demos/campusly/clip.mp4",
    poster: "/demos/campusly/poster.jpg",
    guide: "/demos/campusly/guide.pdf",
  },
  {
    name: "TeamTrack",
    tag: "Team task and time management",
    blurb:
      "Projects, sprints, timers and QA for a small team in one installable app, with an hour-based planner that schedules work around leave and holidays.",
    points: [
      "List, board and Gantt timeline views per project",
      "Task timers with auto-pause and time corrections",
      "QA queue with validated GitHub and GitLab commit links",
      "Timesheets, team scorecard and browser push alerts",
    ],
    stack: ["Next.js 15", "TypeScript", "MongoDB", "Tailwind v4", "Vitest"],
    live: "https://teamtrack-inky-three.vercel.app",
    liveNote: "Team login required",
    clip: "/demos/teamtrack/clip.mp4",
    poster: "/demos/teamtrack/poster.jpg",
  },
];

export const services = [
  {
    title: "AI agents and LLM apps",
    text: "Agents, RAG chatbots and visual workflow builders with LangChain, LangGraph and CrewAI, connected to OpenAI, Claude or Gemini and to your own data.",
    icon: "✦",
    visual: "agent" as const,
  },
  { title: "SaaS and web apps", text: "Dashboards, portals and internal tools with auth, roles and payments, from the first screen to production.", icon: "◆", visual: "dashboard" as const },
  { title: "Marketing sites", text: "Fast Next.js sites that score well on Core Web Vitals and stay easy for your team to edit.", icon: "◎", visual: "site" as const },
  { title: "APIs and backends", text: "Node.js or Go services with SQL, Redis and queues, built to keep working when traffic grows.", icon: "⬡", visual: "api" as const },
  { title: "Rescue and refactor", text: "Slow or fragile React codebase? I find the bottlenecks, fix them and leave it tested.", icon: "↻", visual: "speed" as const },
];

export const steps = [
  { step: "01", title: "Call", text: "A short call to learn what you need and who it is for. You get a written scope and a quote.", visual: "call" as const },
  { step: "02", title: "Design", text: "Wireframes and a clickable prototype, so you see the product before production code.", visual: "design" as const },
  { step: "03", title: "Build", text: "Regular demos on a live preview link, so you see every change as it lands.", visual: "build" as const },
  { step: "04", title: "Launch", text: "Deployed, monitored and handed over with docs your team can follow.", visual: "launch" as const },
];
