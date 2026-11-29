"use client";
import { useEffect, useState } from "react";

const links = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["Process", "#process"],
  ["About", "#about"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // the menu only exists below md; widening the screen must also release the scroll lock
    const wide = matchMedia("(min-width: 768px)");
    const close = () => wide.matches && setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 md:px-6 ${
          scrolled ? "border-base-content/10 bg-base-100/70 shadow-2xl backdrop-blur-xl" : "border-transparent"
        }`}
      >
        <a href="#main" className="flex min-h-11 items-center gap-2 font-semibold tracking-tight" aria-label="Ashish, home">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary font-mono text-sm text-primary-content">A</span>
          <span>Ashish</span>
        </a>
        <ul className="hidden items-center gap-8 text-sm text-base-content/70 md:flex">
          {links.map(([l, h]) => (
            <li key={h}>
              <a href={h} className="draw-link py-2 transition-colors hover:text-base-content">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-primary btn-sm hidden rounded-full px-5 md:inline-flex">
          Hire me
        </a>
        <button
          className="btn btn-ghost btn-circle md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="fixed inset-0 top-20 z-40 bg-base-100/95 px-6 pt-8 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-2 text-3xl font-semibold">
            {[...links, ["Contact", "#contact"]].map(([l, h]) => (
              <li key={h}>
                <a href={h} onClick={() => setOpen(false)} className="block py-3">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary btn-lg mt-8 w-full rounded-full">
            Start a project
          </a>
        </div>
      )}
    </header>
  );
}
