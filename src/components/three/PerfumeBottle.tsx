"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, MeshTransmissionMaterial, Float } from "@react-three/drei";
import type { BottlePalette } from "@/lib/products";
import { ScentPlume } from "./ScentPlume";

interface Props {
  palette: BottlePalette;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  scroll: React.MutableRefObject<number>;
  lowPower?: boolean;
  quality?: { samples: number; resolution: number; motes: number };
}

function useLabelTexture(title: string, subtitle: string, accent: string) {
  return useMemo(() => {
    const w = 1024;
    const h = 640;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#0d0b0c");
    g.addColorStop(0.5, "#171214");
    g.addColorStop(1, "#0a0909");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // gold frame
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.strokeRect(38, 38, w - 76, h - 76);
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(56, 56, w - 112, h - 112);
    ctx.globalAlpha = 1;

    ctx.textAlign = "center";
    ctx.fillStyle = accent;
    ctx.font = "500 34px Georgia, serif";
    ctx.letterSpacing = "14px";
    ctx.fillText("GENESIA", w / 2, 176);

    ctx.font = "italic 400 26px Georgia, serif";
    ctx.globalAlpha = 0.75;
    ctx.fillText("A R O M A", w / 2, 224);
    ctx.globalAlpha = 1;

    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 120, 262);
    ctx.lineTo(w / 2 + 120, 262);
    ctx.stroke();

    ctx.fillStyle = "#f4efe6";
    ctx.font = "400 78px Georgia, serif";
    ctx.fillText(title, w / 2, 400);

    ctx.fillStyle = "rgba(244,239,230,0.62)";
    ctx.font = "400 30px Helvetica, Arial, sans-serif";
    ctx.letterSpacing = "6px";
    ctx.fillText(subtitle, w / 2, 452);

    ctx.fillStyle = accent;
    ctx.font = "400 26px Helvetica, Arial, sans-serif";
    ctx.letterSpacing = "4px";
    ctx.fillText("GAZIPUR · BANGLADESH", w / 2, 548);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [title, subtitle, accent]);
}

export function PerfumeBottle({
  palette,
  pointer,
  scroll,
  lowPower = false,
  quality,
}: Props) {
  const group = useRef<THREE.Group>(null);
  const capRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const spotRef = useRef<THREE.SpotLight>(null);
  const { camera } = useThree();

  const labelTex = useLabelTexture("NOIR OUD", "EXTRAIT DE PARFUM", "#d4af37");

  const goldColor = useMemo(() => {
    switch (palette.cap) {
      case "obsidian":
        return "#1a1a1f";
      case "bronze":
        return "#a8703c";
      case "champagne":
        return "#e8d3a0";
      default:
        return "#d4af37";
    }
  }, [palette.cap]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const s = scroll.current;
    const t = state.clock.elapsedTime;

    if (group.current) {
      // scroll drives the hero rotation, pointer adds a parallax layer
      const targetRotY = s * Math.PI * 1.15 + pointer.current.x * 0.22;
      const targetRotX = -0.06 + s * 0.1 + pointer.current.y * -0.12;
      group.current.rotation.y += (targetRotY - group.current.rotation.y) * (d * 3.6);
      group.current.rotation.x += (targetRotX - group.current.rotation.x) * (d * 3.2);
      group.current.rotation.z += (-pointer.current.x * 0.045 - group.current.rotation.z) * (d * 2.8);

      const targetY = -0.05 + Math.sin(t * 0.55) * 0.045 + s * 0.28;
      group.current.position.y += (targetY - group.current.position.y) * (d * 4);

      const targetX = pointer.current.x * 0.16;
      group.current.position.x += (targetX - group.current.position.x) * (d * 3);
    }

    if (capRef.current) {
      const lift = s * 0.85 + Math.max(0, Math.sin(t * 0.8)) * 0.012;
      capRef.current.position.y += (1.62 + lift - capRef.current.position.y) * (d * 4);
      capRef.current.rotation.y += (s * 0.6 - capRef.current.rotation.y) * (d * 3);
    }

    if (spotRef.current) {
      const px = pointer.current.x * 7;
      const py = 4 + pointer.current.y * -3.5;
      spotRef.current.position.x += (px - spotRef.current.position.x) * (d * 3);
      spotRef.current.position.y += (py - spotRef.current.position.y) * (d * 3);
    }

    if (glowRef.current) {
      const mat = glowRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.2 + Math.sin(t * 0.7) * 0.035 - s * 0.08;
    }

    // gentle camera dolly on scroll
    camera.position.z += (5.4 - s * 1.05 - camera.position.z) * (d * 3);
    camera.position.y += (0.35 + s * 0.32 - camera.position.y) * (d * 3);
    camera.lookAt(0, 0.15 + s * 0.2, 0);
  });

  return (
    <>
      {/* studio rig — a static env map would be a CDN fetch, so we light it locally */}
      <hemisphereLight args={["#f7e6c4", "#120a08", 0.55]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#ffe9c2" />
      <directionalLight position={[-6, 2, -3]} intensity={0.85} color="#c87d32" />
      <pointLight position={[0, -3, 3]} intensity={1.5} color="#d4af37" distance={9} />
      <spotLight
        ref={spotRef}
        position={[2.5, 4, 3.5]}
        angle={0.42}
        penumbra={0.9}
        intensity={22}
        color="#ffd89a"
        distance={16}
      />
      <spotLight
        position={[-3, 1.5, -2.5]}
        angle={0.6}
        penumbra={1}
        intensity={9}
        color="#5c1a22"
        distance={14}
      />

      <Float speed={1.15} rotationIntensity={0.14} floatIntensity={0.42} floatingRange={[-0.05, 0.09]}>
        <group ref={group} scale={lowPower ? 0.98 : 1}>
          {/* ── ambient glow card behind the flacon ── */}
          <mesh ref={glowRef} position={[0, 0.1, -1.4]}>
            <planeGeometry args={[6.4, 7.4]} />
            <meshBasicMaterial
              color={palette.glow}
              transparent
              opacity={0.2}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          {/* ── glass body ── */}
          <RoundedBox args={[1.5, 2.06, 0.62]} radius={0.2} smoothness={7} steps={3}>
            <MeshTransmissionMaterial
              samples={quality?.samples ?? (lowPower ? 2 : 5)}
              resolution={quality?.resolution ?? (lowPower ? 128 : 256)}
              thickness={0.85}
              roughness={0.045}
              ior={1.52}
              chromaticAberration={0.12}
              anisotropicBlur={0.18}
              distortion={0.06}
              distortionScale={0.22}
              temporalDistortion={0}
              color="#ffffff"
              attenuationColor={palette.glass}
              attenuationDistance={2.6}
              clearcoat={1}
              clearcoatRoughness={0.06}
              backside={false}
            />
          </RoundedBox>

          {/* ── liquid inside ── */}
          <RoundedBox args={[1.24, 1.42, 0.4]} radius={0.16} smoothness={6} position={[0, -0.28, 0]}>
            <meshPhysicalMaterial
              color={palette.liquid}
              roughness={0.16}
              metalness={0.06}
              transmission={0.72}
              thickness={1.5}
              ior={1.42}
              attenuationColor={palette.liquidDark}
              attenuationDistance={1.4}
              transparent
              opacity={0.98}
            />
          </RoundedBox>

          {/* ── gold base band ── */}
          <mesh position={[0, -0.93, 0]}>
            <boxGeometry args={[1.44, 0.1, 0.58]} />
            <meshStandardMaterial color={goldColor} metalness={1} roughness={0.24} />
          </mesh>

          {/* ── shoulder ── */}
          <mesh position={[0, 1.03, 0]}>
            <boxGeometry args={[1.1, 0.1, 0.5]} />
            <meshPhysicalMaterial color="#ffffff" transmission={0.9} thickness={0.5} roughness={0.05} ior={1.5} transparent />
          </mesh>

          {/* ── neck ── */}
          <mesh position={[0, 1.24, 0]}>
            <cylinderGeometry args={[0.24, 0.3, 0.32, 32]} />
            <meshPhysicalMaterial color="#ffffff" transmission={0.85} thickness={0.6} roughness={0.06} ior={1.5} transparent />
          </mesh>
          <mesh position={[0, 1.38, 0]}>
            <cylinderGeometry args={[0.29, 0.29, 0.1, 32]} />
            <meshStandardMaterial color={goldColor} metalness={1} roughness={0.18} />
          </mesh>

          {/* ── cap (lifts on scroll) ── */}
          <group ref={capRef} position={[0, 1.62, 0]}>
            <RoundedBox args={[0.66, 0.62, 0.66]} radius={0.09} smoothness={6}>
              <meshStandardMaterial
                color={goldColor}
                metalness={1}
                roughness={palette.cap === "obsidian" ? 0.35 : 0.16}
                envMapIntensity={1.6}
              />
            </RoundedBox>
            <mesh position={[0, 0.33, 0]}>
              <boxGeometry args={[0.3, 0.05, 0.3]} />
              <meshStandardMaterial color="#f6e7b6" metalness={1} roughness={0.1} />
            </mesh>
            {/* cap reflection line */}
            <mesh position={[0.24, 0, 0.335]} rotation={[0, 0, 0.35]}>
              <planeGeometry args={[0.06, 0.44]} />
              <meshBasicMaterial color="#fff6d8" transparent opacity={0.5} />
            </mesh>
          </group>

          {/* ── label ── */}
          {labelTex && (
            <mesh position={[0, -0.12, 0.312]}>
              <planeGeometry args={[1.02, 0.64]} />
              <meshStandardMaterial
                map={labelTex}
                transparent
                roughness={0.42}
                metalness={0.14}
                envMapIntensity={0.7}
              />
            </mesh>
          )}

          {/* ── engraved monogram on the back ── */}
          <mesh position={[0, -0.12, -0.315]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.72, 0.44]} />
            <meshBasicMaterial color={goldColor} transparent opacity={0.16} />
          </mesh>
        </group>
      </Float>

      {/* scent escaping the atomiser — outside the rotating group so it rises true */}
      <ScentPlume origin={[0, 1.86, 0.02]} lowPower={lowPower} moteCount={quality?.motes} />
    </>
  );
}
