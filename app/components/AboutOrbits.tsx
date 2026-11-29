"use client";
import { useThreeScene, type Pointer } from "./useThreeScene";

type Ctx = Parameters<Parameters<typeof useThreeScene>[0]>[0];

// Three tilted rings of glowing particles orbiting at different speeds; they open outward as the section scrolls by.
function setup({ THREE, scene, camera, host }: Ctx) {
  camera.position.set(0, 0, 7.5);
  const rings = [
    { r: 2.3, color: "#6ff2c2", tilt: [1.15, 0.2], speed: 0.18 },
    { r: 2.9, color: "#5cc8ff", tilt: [1.35, -0.45], speed: -0.12 },
    { r: 3.5, color: "#ffb547", tilt: [0.95, 0.6], speed: 0.08 },
  ].map(({ r, color, tilt, speed }) => {
    const n = 520, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, rr = r + (Math.random() - 0.5) * 0.16;
      pos.set([Math.cos(a) * rr, (Math.random() - 0.5) * 0.08, Math.sin(a) * rr], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.05, color, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
    const holder = new THREE.Group();
    holder.rotation.set(tilt[0], 0, tilt[1]);
    holder.add(pts);
    scene.add(holder);
    return { pts, holder, speed };
  });

  return (time: number, pointer: Pointer) => {
    const r = host.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight - r.top) / (innerHeight + r.height), 0), 1); // 0 entering, 1 leaving
    const spread = 0.8 + p * 0.45;
    rings.forEach(({ pts, holder, speed }, i) => {
      pts.rotation.y = time * speed;
      holder.scale.setScalar(spread + i * p * 0.08);
    });
    scene.rotation.y += (pointer.x * 0.5 - scene.rotation.y) * 0.05;
    scene.rotation.x += (pointer.y * 0.3 - scene.rotation.x) * 0.05;
  };
}

export default function AboutOrbits({ className = "" }: { className?: string }) {
  const ref = useThreeScene(setup);
  return <div ref={ref} aria-hidden className={`pointer-events-none [&>canvas]:h-full [&>canvas]:w-full ${className}`} />;
}
