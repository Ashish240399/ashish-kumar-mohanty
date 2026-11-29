"use client";
import { useThreeScene, type Pointer } from "./useThreeScene";

type Ctx = Parameters<Parameters<typeof useThreeScene>[0]>[0];

// A network globe: nodes on a sphere, each linked to its nearest neighbours, with pulses running along the links.
function setup({ THREE, scene, camera }: Ctx) {
  camera.position.set(0, 0, 6.4);
  const N = 220, R = 2.2;
  const nodes: InstanceType<typeof THREE.Vector3>[] = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.399963; // golden-angle spiral
    nodes.push(new THREE.Vector3(Math.cos(a) * r * R, y * R, Math.sin(a) * r * R));
  }

  const edges: [number, number][] = [];
  const seen = new Set<string>();
  nodes.forEach((p, i) => {
    nodes
      .map((q, j) => [j, p.distanceToSquared(q)] as const)
      .filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 3)
      .forEach(([j]) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) return;
        seen.add(key);
        edges.push([i, j]);
      });
  });

  const group = new THREE.Group();
  scene.add(group);

  const nodeGeo = new THREE.BufferGeometry().setFromPoints(nodes);
  const nodeCol = new Float32Array(N * 3);
  const mint = new THREE.Color("#6ff2c2"), blue = new THREE.Color("#5cc8ff"), tmp = new THREE.Color();
  nodes.forEach((p, i) => {
    tmp.copy(mint).lerp(blue, (p.y / R + 1) / 2);
    nodeCol.set([tmp.r, tmp.g, tmp.b], i * 3);
  });
  nodeGeo.setAttribute("color", new THREE.BufferAttribute(nodeCol, 3));
  group.add(new THREE.Points(nodeGeo, new THREE.PointsMaterial({ size: 0.08, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false })));

  const linePos = new Float32Array(edges.length * 6);
  edges.forEach(([a, b], k) => linePos.set([nodes[a].x, nodes[a].y, nodes[a].z, nodes[b].x, nodes[b].y, nodes[b].z], k * 6));
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
  group.add(
    new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: "#6ff2c2", transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false })),
  );

  const P = 36;
  const pulses = Array.from({ length: P }, () => ({ e: (Math.random() * edges.length) | 0, t: Math.random(), v: 0.4 + Math.random() * 0.5 }));
  const pulsePos = new Float32Array(P * 3);
  const pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
  group.add(new THREE.Points(pulseGeo, new THREE.PointsMaterial({ size: 0.11, color: "#ffb547", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));

  const at = new THREE.Vector3();
  let last = 0;
  return (time: number, pointer: Pointer) => {
    const dt = Math.min(time - last, 0.1);
    last = time;
    pulses.forEach((p, k) => {
      p.t += dt * p.v;
      if (p.t >= 1) {
        // hop to a link that starts where this one ended, so pulses travel across the network
        const end = edges[p.e][1];
        const next = edges.findIndex(([a], idx) => a === end && idx !== p.e);
        p.e = next >= 0 ? next : (Math.random() * edges.length) | 0;
        p.t = 0;
      }
      const [a, b] = edges[p.e];
      at.lerpVectors(nodes[a], nodes[b], p.t);
      pulsePos.set([at.x, at.y, at.z], k * 3);
    });
    pulseGeo.attributes.position.needsUpdate = true;
    group.rotation.y = time * 0.12 + pointer.x * 0.8;
    group.rotation.x += (0.25 + pointer.y * 0.5 - group.rotation.x) * 0.05;
  };
}

export default function ServicesGlobe({ className = "" }: { className?: string }) {
  const ref = useThreeScene(setup);
  return <div ref={ref} aria-hidden className={`pointer-events-none [&>canvas]:h-full [&>canvas]:w-full ${className}`} />;
}
