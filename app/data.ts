// All facts below come from the public GitHub profile github.com/Ashish240399 and its repos.
export const profile = {
  name: "Ashish Kumar Mohanty",
  short: "Ashish",
  role: "Full-stack developer",
  company: "SkyServe.ai",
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
  stack: string[];
  repo: string;
  live?: string;
  year: string;
  code: string[];
};

const gh = (r: string) => `https://github.com/Ashish240399/${r}`;

export const projects: Project[] = [
  {
    name: "Redoq",
    tag: "Content approval platform",
    blurb:
      "Authors write content and push it through a two-stage review. Rejected work goes back for edits, and a resubmission restarts the review from level one.",
    stack: ["React", "Vite", "TypeScript", "Express", "MySQL", "JWT"],
    repo: gh("redoq"),
    year: "2026",
    code: ["POST /content/:id/submit", "→ status: pending_l1", "PATCH /review/l1  approve ✓", "→ status: pending_l2", "PATCH /review/l2  reject ✗", "→ status: changes_requested"],
  },
  {
    name: "Go backend series",
    tag: "11 production-style services",
    blurb:
      "Auth with JWT and RBAC, a URL shortener with rate limiting, a WebSocket chat, a RabbitMQ notifier, an API gateway with a circuit breaker, gRPC microservices and a Kubernetes operator.",
    stack: ["Go", "PostgreSQL", "Redis", "RabbitMQ", "gRPC", "Docker", "K8s"],
    repo: gh("golang-practice-projects"),
    year: "2026",
    code: ["$ go run ./cmd/gateway", "listening :8080", "GET /v1/links/x7k  200", "breaker[orders]  closed", "GET /v1/orders    503", "breaker[orders]  open ⚡"],
  },
  {
    name: "Micro-frontend shell",
    tag: "Independently shipped UIs",
    blurb:
      "A host app that loads separately built frontends at runtime, so teams can ship parts of one product without redeploying the whole thing.",
    stack: ["TypeScript", "React"],
    repo: gh("micro-frontend"),
    year: "2026",
    code: ["host  ─┬─ remote/auth", "       ├─ remote/catalog", "       └─ remote/checkout", "", "loadRemote('catalog')", "✓ mounted"],
  },
  {
    name: "Task manager",
    tag: "Team task board",
    blurb: "Create, assign and track tasks across a board, written end to end in TypeScript.",
    stack: ["TypeScript", "React"],
    repo: gh("Task-Management-Application"),
    year: "2026",
    code: ["todo        3", "in_progress 2", "done        7", "", "assign(task#14, @ashish)", "✓ moved → in_progress"],
  },
  {
    name: "e-Commerce",
    tag: "Store with checkout",
    blurb:
      "Sign up with email validation, browse products, keep a cart and pay through an integrated checkout. Frontend in TypeScript, services in Python, shipped in Docker.",
    stack: ["TypeScript", "Python", "Docker"],
    repo: gh("e-Commerce"),
    year: "2024",
    code: ["cart.add(sku_2041) ×2", "cart.total  ₹ 3,498", "checkout()", "→ payment intent created", "→ order paid ✓", ""],
  },
  {
    name: "Book Review",
    tag: "Reader community",
    blurb: "Readers find new books, post reviews and talk with other readers about what they read.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    repo: gh("book-review"),
    live: "https://book-review-umber.vercel.app/",
    year: "2024",
    code: ["GET /books?q=dune", "→ 12 results", "POST /reviews", "  rating: ★★★★★", "→ 201 created", ""],
  },
  {
    name: "Movie Watchlist",
    tag: "Personal film list",
    blurb: "Search films, save them to a private watchlist and clear what you have already seen.",
    stack: ["Next.js", "TypeScript"],
    repo: gh("movie-watchlist"),
    live: "https://movie-watchlist-opal.vercel.app",
    year: "2024",
    code: ["search('interstellar')", "→ 1 match", "watchlist.add()", "✓ saved", "", ""],
  },
  {
    name: "Strapi app",
    tag: "Headless CMS site",
    blurb: "A frontend fed by a Strapi CMS backend, so editors change content without touching code.",
    stack: ["JavaScript", "Strapi", "Node.js"],
    repo: gh("strapi-app-frontend"),
    live: "https://strapi-app-frontend.vercel.app",
    year: "2024",
    code: ["GET /api/articles?populate=*", "→ 200  8 items", "revalidate()", "✓ page rebuilt", "", ""],
  },
];

export const services = [
  { title: "SaaS and web apps", text: "Dashboards, portals and internal tools with auth, roles and payments, from the first screen to production.", icon: "◆" },
  { title: "Marketing sites", text: "Fast Next.js sites that score well on Core Web Vitals and stay easy for your team to edit.", icon: "◎" },
  { title: "APIs and backends", text: "Node.js or Go services with SQL, Redis and queues, built to keep working when traffic grows.", icon: "⬡" },
  { title: "Rescue and refactor", text: "Slow or fragile React codebase? I find the bottlenecks, fix them and leave it tested.", icon: "↻" },
];

export const steps = [
  { step: "01", title: "Call", text: "A short call to learn what you need and who it is for. You get a written scope and a quote." },
  { step: "02", title: "Design", text: "Wireframes and a clickable prototype, so you see the product before production code." },
  { step: "03", title: "Build", text: "Regular demos on a live preview link, so you see every change as it lands." },
  { step: "04", title: "Launch", text: "Deployed, monitored and handed over with docs your team can follow." },
];
