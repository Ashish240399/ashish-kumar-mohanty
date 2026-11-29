import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-base-content/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-base-content/50 md:flex-row md:px-10">
        <p>
          © {profile.name} · {profile.location}
        </p>
        <p>Built with Next.js, Tailwind CSS, daisyUI and Motion.</p>
        <a href="#main" className="draw-link inline-flex min-h-11 items-center hover:text-base-content">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
