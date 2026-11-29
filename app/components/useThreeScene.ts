"use client";
import { useEffect, useRef } from "react";
import type * as Three from "three";

export type Pointer = { x: number; y: number };
type Ctx = { THREE: typeof Three; scene: Three.Scene; camera: Three.PerspectiveCamera; host: HTMLDivElement };
// `setup` builds the scene once and returns the per-frame update; keep it at module level so it never changes.
type Setup = (ctx: Ctx) => (time: number, pointer: Pointer) => void;

// Shared Three.js plumbing: loads three on the client only, sizes to the host, animates only while on
// screen, draws one still frame under reduced motion, and frees GPU memory on unmount.
export function useThreeScene(setup: Setup) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let stop = () => {};
    let cancelled = false;

    import("three").then((THREE) => {
      if (cancelled) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      host.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      const frame = setup({ THREE, scene, camera, host });

      const pointer: Pointer = { x: 0, y: 0 };
      const clock = new THREE.Clock();
      const draw = () => {
        frame(reduce ? 0 : clock.getElapsedTime(), pointer);
        renderer.render(scene, camera);
      };
      const resize = () => {
        const w = host.clientWidth, h = Math.max(host.clientHeight, 1);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (reduce) draw();
      };
      const onMove = (e: PointerEvent) => {
        pointer.x = e.clientX / innerWidth - 0.5;
        pointer.y = e.clientY / innerHeight - 0.5;
      };

      let raf = 0, visible = false;
      const loop = () => {
        draw();
        raf = visible ? requestAnimationFrame(loop) : 0;
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !reduce && !raf) raf = requestAnimationFrame(loop);
      });
      io.observe(host);
      if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

      stop = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        scene.traverse((o) => {
          const m = o as Three.Mesh;
          m.geometry?.dispose();
          (Array.isArray(m.material) ? m.material : m.material ? [m.material] : []).forEach((x) => x.dispose());
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, [setup]);

  return ref;
}
