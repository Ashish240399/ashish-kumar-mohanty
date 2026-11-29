"use client";
import { useEffect, useRef } from "react";

// Three.js field of points rolling like a sea; the camera leans toward the pointer. Loads three only on the client.
export default function ContactWave() {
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
      camera.position.set(0, 3.2, 9);

      const COLS = 140, ROWS = 70, GAP = 0.22;
      const count = COLS * ROWS;
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const a = new THREE.Color("#6ff2c2"), b = new THREE.Color("#5cc8ff"), c = new THREE.Color("#ffb547"), tmp = new THREE.Color();
      for (let i = 0; i < COLS; i++)
        for (let j = 0; j < ROWS; j++) {
          const k = (i * ROWS + j) * 3;
          pos[k] = (i - COLS / 2) * GAP;
          pos[k + 2] = (j - ROWS / 2) * GAP;
          const t = i / (COLS - 1);
          tmp.copy(t < 0.5 ? a : b).lerp(t < 0.5 ? b : c, t < 0.5 ? t * 2 : t * 2 - 1);
          col[k] = tmp.r;
          col[k + 1] = tmp.g;
          col[k + 2] = tmp.b;
        }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
      scene.add(new THREE.Points(geo, mat));

      const pointer = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        pointer.x = e.clientX / innerWidth - 0.5;
        pointer.y = e.clientY / innerHeight - 0.5;
      };
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = host;
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      const wave = (time: number) => {
        for (let k = 0; k < count * 3; k += 3) {
          const x = pos[k], z = pos[k + 2];
          pos[k + 1] = Math.sin(x * 0.55 + time) * 0.45 + Math.cos(z * 0.7 + time * 0.8) * 0.35;
        }
        geo.attributes.position.needsUpdate = true;
      };

      let raf = 0, visible = false;
      const clock = new THREE.Clock();
      const frame = () => {
        const t = clock.getElapsedTime() * 0.8;
        wave(t);
        camera.position.x += (pointer.x * 3 - camera.position.x) * 0.04;
        camera.position.y += (3.2 - pointer.y * 1.5 - camera.position.y) * 0.04;
        camera.lookAt(0, 1.4, 0);
        renderer.render(scene, camera);
        raf = visible ? requestAnimationFrame(frame) : 0;
      };

      if (reduce) {
        wave(0);
        camera.lookAt(0, 1.4, 0);
        renderer.render(scene, camera);
      } else {
        window.addEventListener("pointermove", onMove, { passive: true });
      }
      // only animate while the section is on screen
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !reduce && !raf) raf = requestAnimationFrame(frame);
      });
      io.observe(host);

      stop = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_80%,transparent)] [&>canvas]:h-full [&>canvas]:w-full"
    />
  );
}
