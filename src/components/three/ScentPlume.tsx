"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface Props {
  /** anchor of the plume in scene space (bottle neck) */
  origin?: [number, number, number];
  lowPower?: boolean;
  moteCount?: number;
}

/* ── soft round particle sprite, generated once ─────────────────────────── */
function useSoftDot() {
  return useMemo(() => {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.22, "rgba(255,246,222,0.82)");
    g.addColorStop(0.55, "rgba(212,175,55,0.28)");
    g.addColorStop(1, "rgba(212,175,55,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

/* ── wispy smoke ribbon texture ─────────────────────────────────────────── */
function useWispTexture(seed: number) {
  return useMemo(() => {
    const w = 256;
    const h = 512;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // stacked, offset radial blobs read as curling smoke
    let s = seed;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };

    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const t = i / 26;
      const cy = h * (0.94 - t * 0.92);
      const cx = w / 2 + Math.sin(t * 5.2 + seed) * (w * 0.17) + (rand() - 0.5) * 26;
      const r = w * (0.16 + t * 0.2) * (0.7 + rand() * 0.55);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      const a = (1 - t) * 0.3 + 0.05;
      g.addColorStop(0, `rgba(255,243,214,${a})`);
      g.addColorStop(0.45, `rgba(226,190,110,${a * 0.45})`);
      g.addColorStop(1, "rgba(200,125,50,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }, [seed]);
}

/* ── scent particles rising off the atomiser ───────────────────────────── */
function ScentMotes({
  count,
  origin,
  dot,
}: {
  count: number;
  origin: [number, number, number];
  dot: THREE.Texture | null;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // x, y, z, riseSpeed, phase, swirlRadius, life
  const seeds = useMemo(() => {
    const arr = new Float32Array(count * 7);
    for (let i = 0; i < count; i++) {
      const b = i * 7;
      arr[b] = (Math.random() - 0.5) * 0.5;
      arr[b + 1] = Math.random();
      arr[b + 2] = (Math.random() - 0.5) * 0.5;
      arr[b + 3] = 0.14 + Math.random() * 0.34;
      arr[b + 4] = Math.random() * Math.PI * 2;
      arr[b + 5] = 0.12 + Math.random() * 0.62;
      arr[b + 6] = 2.6 + Math.random() * 3.4;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const d = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const b = i * 7;
      // advance the life cycle
      seeds[b + 1] += (d * seeds[b + 3]) / seeds[b + 6];
      if (seeds[b + 1] > 1) {
        seeds[b + 1] = 0;
        seeds[b] = (Math.random() - 0.5) * 0.5;
        seeds[b + 2] = (Math.random() - 0.5) * 0.5;
      }

      const life = seeds[b + 1];
      const swirl = seeds[b + 5] * life;
      const ang = seeds[b + 4] + t * 0.55 + life * 2.4;

      const x = origin[0] + seeds[b] + Math.cos(ang) * swirl * 0.7;
      const y = origin[1] + life * seeds[b + 6] * 0.42;
      const z = origin[2] + seeds[b + 2] + Math.sin(ang) * swirl * 0.45;

      // grow slightly then fade out
      const grow = 0.02 + life * 0.055;
      const fade = Math.sin(Math.min(1, life) * Math.PI) ** 0.75;

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(grow * (0.45 + fade * 0.9));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;

    const mat = mesh.material as THREE.PointsMaterial & THREE.MeshBasicMaterial;
    if (mat) mat.opacity = 0.42 + Math.sin(t * 0.8) * 0.06;
  });

  if (!dot) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={dot}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </instancedMesh>
  );
}

/* ── curling smoke ribbons ─────────────────────────────────────────────── */
function SmokeRibbon({
  texture,
  origin,
  offset,
  speed,
  seed,
  height = 3.4,
  width = 0.95,
  opacity = 0.5,
}: {
  texture: THREE.Texture | null;
  origin: [number, number, number];
  offset: [number, number, number];
  speed: number;
  seed: number;
  height?: number;
  width?: number;
  opacity?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const m = ref.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    const phase = t * speed + seed;

    m.position.y = origin[1] + offset[1] + Math.sin(phase * 0.6) * 0.09;
    m.position.x = origin[0] + offset[0] + Math.sin(phase * 0.42) * 0.16;
    m.rotation.z = Math.sin(phase * 0.5) * 0.16 + offset[0] * 0.16;
    m.rotation.y = Math.sin(phase * 0.31) * 0.34;
    m.scale.x = 1 + Math.sin(phase * 0.7) * 0.13;

    const mat = m.material as THREE.MeshBasicMaterial;
    // slow breathing pulse, never fully transparent
    mat.opacity = opacity * (0.62 + Math.sin(phase * 0.9) * 0.26);
  });

  if (!texture) return null;

  return (
    <mesh ref={ref} position={[origin[0] + offset[0], origin[1] + offset[1], origin[2] + offset[2]]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ── mist pooling above the cap and spilling over the glass ────────────── */
function MistHalo({ dot, origin }: { dot: THREE.Texture | null; origin: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const m = ref.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    const p = (t * 0.35) % 1;
    m.position.y = origin[1] + 0.05 + p * 1.15;
    m.scale.setScalar(0.9 + p * 1.5);
    const mat = m.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.34 * (1 - p) ** 1.4;
  });
  if (!dot) return null;
  return (
    <mesh ref={ref} position={[origin[0], origin[1], origin[2] + 0.18]}>
      <planeGeometry args={[1.5, 1.5]} />
      <meshBasicMaterial
        map={dot}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

export function ScentPlume({ origin = [0, 1.95, 0], lowPower = false, moteCount }: Props) {
  const dot = useSoftDot();
  const wispA = useWispTexture(3);
  const wispB = useWispTexture(11);
  const group = useRef<THREE.Group>(null);

  // keep textures from leaking on hot reload
  useEffect(() => {
    return () => {
      dot?.dispose();
      wispA?.dispose();
      wispB?.dispose();
    };
  }, [dot, wispA, wispB]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.x = Math.sin(t * 0.3) * 0.045;
    group.current.position.z = Math.cos(t * 0.24) * 0.035;
  });

  return (
    <group ref={group}>
      {/* mist escaping the atomiser */}
      <MistHalo dot={dot} origin={origin} />

      {/* curling ribbons of scent */}
      <SmokeRibbon
        texture={wispA}
        origin={origin}
        offset={[0.02, 0.95, 0.05]}
        speed={0.28}
        seed={0.4}
        height={3.6}
        width={1.05}
        opacity={lowPower ? 0.34 : 0.46}
      />
      <SmokeRibbon
        texture={wispB}
        origin={origin}
        offset={[-0.16, 1.15, -0.06]}
        speed={0.21}
        seed={2.1}
        height={3.1}
        width={0.82}
        opacity={lowPower ? 0.24 : 0.34}
      />
      {!lowPower && (
        <SmokeRibbon
          texture={wispA}
          origin={origin}
          offset={[0.18, 1.5, 0.1]}
          speed={0.17}
          seed={4.6}
          height={2.6}
          width={0.66}
          opacity={0.2}
        />
      )}

      {/* the scent itself, as drifting motes */}
      <ScentMotes count={moteCount ?? (lowPower ? 46 : 118)} origin={origin} dot={dot} />
    </group>
  );
}
