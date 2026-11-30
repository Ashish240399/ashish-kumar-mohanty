"use client";
import { useEffect, useRef } from "react";

const WORDS = ["ASHISH", "</>", "SHIP IT"];
const COLORS = ["#6ff2c2", "#5cc8ff", "#ffb547"];

type P = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; c: number; free: boolean };

// Particles sample a word drawn offscreen, spring to it, scatter from the pointer, and morph on click.
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(document.body).fontFamily;
    let w = 0, h = 0, raf = 0, visible = true, word = 0, timer = 0;
    const ps: P[] = [];
    const mouse = { x: -9999, y: -9999 };

    // headline position inside the hero, from layout offsets so scroll transforms don't skew it
    function topIn(selector: string, fallback: number, bottomEdge = false) {
      const section = canvas!.closest("section");
      let el = section?.querySelector(selector) as HTMLElement | null;
      if (!section || !el) return fallback;
      let y = bottomEdge ? el.offsetHeight : 0;
      while (el && el !== section) {
        y += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      return y;
    }

    function targets(text: string) {
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d")!;
      const mobile = w < 768;
      // fit the word into the empty band between the top labels and the headline, so they never overlap
      const top = topIn(".hud", mobile ? 88 : 100, true) + (mobile ? 12 : 20);
      const bottom = Math.max(top + 60, topIn("h1", h * 0.4) - (mobile ? 16 : 28));
      const band = bottom - top;
      let size = band * 0.9;
      o.font = `800 ${size}px ${font}`;
      const fit = (w * (mobile ? 0.86 : 0.7)) / o.measureText(text).width;
      if (fit < 1) size *= fit;
      o.font = `800 ${size}px ${font}`;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillStyle = "#fff";
      o.fillText(text, w / 2, top + band / 2);
      const data = o.getImageData(0, 0, w, h).data;
      let gap = mobile ? 4 : 5;
      let pts: [number, number][] = [];
      do {
        pts = [];
        for (let y = 0; y < h; y += gap)
          for (let x = 0; x < w; x += gap) if (data[(y * w + x) * 4 + 3] > 128) pts.push([x, y]);
        gap++;
      } while (pts.length > 4200);
      return pts;
    }

    function setWord(i: number, burst = false) {
      const pts = targets(WORDS[i % WORDS.length]);
      while (ps.length < pts.length + 250) {
        ps.push({ x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0, tx: 0, ty: 0, c: 0, free: true });
      }
      // shuffle so particles travel across the canvas when morphing
      for (let k = pts.length - 1; k > 0; k--) {
        const j = (Math.random() * (k + 1)) | 0;
        [pts[k], pts[j]] = [pts[j], pts[k]];
      }
      ps.forEach((p, k) => {
        const t = pts[k];
        p.free = !t;
        p.tx = t ? t[0] : Math.random() * w;
        p.ty = t ? t[1] : Math.random() * h;
        p.c = Math.min(2, Math.floor((p.tx / w) * 3));
        if (burst) {
          p.vx += (Math.random() - 0.5) * 24;
          p.vy += (Math.random() - 0.5) * 24;
        }
      });
    }

    function draw(clear = false) {
      if (clear) ctx!.clearRect(0, 0, w, h);
      else {
        ctx!.globalCompositeOperation = "destination-out";
        ctx!.fillStyle = "rgba(0,0,0,0.32)";
        ctx!.fillRect(0, 0, w, h);
      }
      ctx!.globalCompositeOperation = "lighter";
      for (let c = 0; c < 3; c++) {
        ctx!.fillStyle = COLORS[c];
        for (const p of ps) {
          if (p.c !== c) continue;
          ctx!.globalAlpha = p.free ? 0.25 : 0.9;
          const s = p.free ? 1.2 : 1.8;
          ctx!.fillRect(p.x, p.y, s, s);
        }
      }
      ctx!.globalAlpha = 1;
      ctx!.globalCompositeOperation = "source-over";
    }

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const r = canvas!.getBoundingClientRect();
      w = Math.max(1, Math.floor(r.width));
      h = Math.max(1, Math.floor(r.height));
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      setWord(word);
      if (reduce) {
        ps.forEach((p) => {
          p.x = p.tx;
          p.y = p.ty;
        });
        draw(true);
      }
    }

    function step() {
      const R = w < 768 ? 70 : 120;
      for (const p of ps) {
        if (p.free) {
          p.tx += (Math.random() - 0.5) * 2;
          p.ty += (Math.random() - 0.5) * 2;
        }
        p.vx = (p.vx + (p.tx - p.x) * 0.02) * 0.86;
        p.vy = (p.vy + (p.ty - p.y) * 0.02) * 0.86;
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R && d2 > 0.01) {
          const d = Math.sqrt(d2), f = (1 - d / R) * 5;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.x += p.vx;
        p.y += p.vy;
      }
      draw();
      raf = visible ? requestAnimationFrame(step) : 0;
    }

    const next = () => {
      word++;
      setWord(word, true);
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const hero = canvas.parentElement!;

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    if (reduce) return () => ro.disconnect();

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    hero.addEventListener("click", next);
    timer = window.setInterval(() => visible && !document.hidden && next(), 7000);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(step);
    });
    io.observe(canvas);
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
      ro.disconnect();
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      hero.removeEventListener("click", next);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}
