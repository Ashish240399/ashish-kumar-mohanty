"use client";
import { useThreeScene, type Pointer } from "./useThreeScene";

type Ctx = Parameters<Parameters<typeof useThreeScene>[0]>[0];

// A field of points rolling like a sea; the camera leans toward the pointer.
function setup({ THREE, scene, camera }: Ctx) {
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
      col.set([tmp.r, tmp.g, tmp.b], k);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  scene.add(
    new THREE.Points(
      geo,
      new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
    ),
  );

  return (time: number, pointer: Pointer) => {
    const t = time * 0.8;
    for (let k = 0; k < count * 3; k += 3) {
      pos[k + 1] = Math.sin(pos[k] * 0.55 + t) * 0.45 + Math.cos(pos[k + 2] * 0.7 + t * 0.8) * 0.35;
    }
    geo.attributes.position.needsUpdate = true;
    camera.position.x += (pointer.x * 3 - camera.position.x) * 0.04;
    camera.position.y += (3.2 - pointer.y * 1.5 - camera.position.y) * 0.04;
    camera.lookAt(0, 1.4, 0);
  };
}

export default function ContactWave() {
  const ref = useThreeScene(setup);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_80%,transparent)] [&>canvas]:h-full [&>canvas]:w-full"
    />
  );
}
