"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface Props {
  count?: number;
  radius?: number;
  height?: number;
  colorA?: string;
  colorB?: string;
}

/**
 * Floating golden mist — instanced motes drifting upward with additive blending.
 */
export function GoldMist({
  count = 150,
  radius = 5.4,
  height = 6,
  colorA = "#d4af37",
  colorB = "#c87d32",
}: Props) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const { seeds, colors } = useMemo(() => {
    const seeds = new Float32Array(count * 5); // x, y, z, speed, phase
    const colors = new Float32Array(count * 3);
    const a = new THREE.Color(colorA);
    const b = new THREE.Color(colorB);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.pow(Math.random(), 0.62) * radius;
      seeds[i * 5 + 0] = Math.cos(angle) * r;
      seeds[i * 5 + 1] = (Math.random() - 0.5) * height;
      seeds[i * 5 + 2] = Math.sin(angle) * r * 0.9 - 0.6;
      seeds[i * 5 + 3] = 0.1 + Math.random() * 0.42;
      seeds[i * 5 + 4] = Math.random() * Math.PI * 2;
      c.copy(a).lerp(b, Math.random());
      colors[i * 3 + 0] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { seeds, colors };
  }, [count, radius, height, colorA, colorB]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // per-instance tint via InstancedMesh.instanceColor (three handles the shader flag)
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      c.setRGB(colors[i * 3], colors[i * 3 + 1], colors[i * 3 + 2]);
      mesh.setColorAt(i, c);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [colors, count]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const d = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const base = i * 5;
      let x = seeds[base];
      let y = seeds[base + 1];
      const z = seeds[base + 2];
      const speed = seeds[base + 3];
      const phase = seeds[base + 4];

      y += speed * d * 1.6;
      if (y > height / 2) y = -height / 2;
      x += Math.sin(t * 0.32 + phase) * d * 0.16;
      const wobble = Math.sin(t * 0.6 + phase * 2.1);
      const scale = (0.012 + (i % 5) * 0.0055) * (1 + wobble * 0.32);

      dummy.position.set(x, y, z + wobble * 0.08);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      seeds[base + 1] = y;
      seeds[base] = x;
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </instancedMesh>
  );
}

/**
 * Slow-drifting volumetric smoke planes behind the flacon.
 */
export function SmokeVeil() {
  const group = useRef<THREE.Group>(null);
  const tex = useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(212,175,55,0.55)");
    g.addColorStop(0.35, "rgba(200,125,50,0.22)");
    g.addColorStop(0.7, "rgba(42,8,12,0.08)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.z = Math.sin(t * 0.12) * 0.06;
    group.current.position.y = Math.sin(t * 0.22) * 0.12;
  });

  if (!tex) return null;

  return (
    <group ref={group} position={[0, 0, -2.2]}>
      <mesh position={[-1.6, 0.6, 0]}>
        <planeGeometry args={[7, 7]} />
        <meshBasicMaterial map={tex} transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[1.9, -1.1, -0.4]} rotation={[0, 0, 1.2]}>
        <planeGeometry args={[8, 8]} />
        <meshBasicMaterial map={tex} transparent opacity={0.34} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[0, 2.4, -1.2]} rotation={[0, 0, 2.4]}>
        <planeGeometry args={[9, 9]} />
        <meshBasicMaterial map={tex} transparent opacity={0.26} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}
