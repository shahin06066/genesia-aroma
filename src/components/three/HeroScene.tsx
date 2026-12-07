"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { AdaptiveDpr, Preload } from "@react-three/drei";
import * as THREE from "three";
import { PerfumeBottle } from "./PerfumeBottle";
import { GoldMist, SmokeVeil } from "./GoldMist";
import { products } from "@/lib/products";

const activeProduct = products[0];

/** Marks the scene as live in the DOM (used for QA + the fade-in). */
function SceneReady() {
  const { scene } = useThree();
  useEffect(() => {
    const el = document.querySelector("[data-hero-stage]");
    if (el) el.setAttribute("data-webgl", "live");
  }, [scene]);
  return null;
}

function TransparentClear() {
  const { gl } = useThree();
  useEffect(() => {
    gl.setClearAlpha(0);
    gl.setClearColor(0x000000, 0);
  }, [gl]);
  return null;
}

/** Fallback artwork for low-power / reduced-motion devices. */
export function StaticBottleFallback({ className = "" }: { className?: string }) {
  const p = activeProduct.palette;
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div
        className="absolute h-[62%] w-[62%] rounded-full blur-[90px]"
        style={{ background: `radial-gradient(circle, ${p.glow}aa, transparent 68%)` }}
      />
      <svg viewBox="0 0 260 420" className="relative h-full w-auto drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]">
        <defs>
          <linearGradient id="glassF" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="42%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="liquidF" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.liquid} />
            <stop offset="100%" stopColor={p.liquidDark} />
          </linearGradient>
          <linearGradient id="goldF" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7ecc6" />
            <stop offset="38%" stopColor="#d4af37" />
            <stop offset="72%" stopColor="#8c6c1c" />
            <stop offset="100%" stopColor="#f0dda2" />
          </linearGradient>
        </defs>
        <rect x="58" y="96" width="144" height="256" rx="22" fill="url(#liquidF)" opacity="0.92" />
        <rect x="68" y="186" width="124" height="156" rx="16" fill="url(#liquidF)" />
        <rect x="52" y="88" width="156" height="272" rx="26" fill="url(#glassF)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.6" />
        <rect x="52" y="330" width="156" height="14" rx="4" fill="url(#goldF)" />
        <rect x="86" y="46" width="88" height="46" rx="6" fill="url(#glassF)" stroke="rgba(255,255,255,0.2)" />
        <rect x="106" y="8" width="48" height="42" rx="7" fill="url(#goldF)" />
        <rect x="118" y="14" width="8" height="30" fill="#fff6d8" opacity="0.55" />
        <rect x="96" y="212" width="68" height="76" rx="3" fill="#0d0b0c" stroke="#d4af37" strokeWidth="1.6" />
        <text x="130" y="238" textAnchor="middle" fill="#d4af37" fontSize="11" fontFamily="Georgia, serif" letterSpacing="2">
          GENESIA
        </text>
        <text x="130" y="256" textAnchor="middle" fill="#f4efe6" fontSize="15" fontFamily="Georgia, serif">
          NOIR
        </text>
        <text x="130" y="274" textAnchor="middle" fill="#a9a29a" fontSize="7.5" fontFamily="Helvetica, Arial" letterSpacing="1.4">
          EXTRAIT
        </text>
        <rect x="70" y="104" width="10" height="230" rx="5" fill="#ffffff" opacity="0.14" />
      </svg>
    </div>
  );
}

export function HeroScene({
  scrollRef,
  lowPower,
  compact = false,
}: {
  scrollRef: React.MutableRefObject<number>;
  lowPower: boolean;
  compact?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);
  const hostRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // don't even mount the canvas if WebGL is unavailable — show the still flacon
    try {
      const probe = document.createElement("canvas");
      const gl =
        probe.getContext("webgl2") ||
        probe.getContext("webgl") ||
        probe.getContext("experimental-webgl");
      if (!gl) setFailed(true);
    } catch {
      setFailed(true);
    }
    const t = setTimeout(() => setMounted(true), 120);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onLeave = () => {
      target.current.x = 0;
      target.current.y = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const smoothed = { x: 0, y: 0 };
    const loop = () => {
      // light smoothing so the spotlight glides instead of snapping
      smoothed.x += (target.current.x - smoothed.x) * 0.045;
      smoothed.y += (target.current.y - smoothed.y) * 0.045;
      pointer.current.x = smoothed.x;
      pointer.current.y = smoothed.y;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // stop rendering entirely when the hero leaves the viewport
  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // drag-to-rotate: lets touch users actually interact with the bottle
  const dragging = useRef(false);
  const dragX = useRef(0);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const down = (e: PointerEvent) => {
      dragging.current = true;
      dragX.current = e.clientX;
    };
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      target.current.x = Math.max(-1, Math.min(1, target.current.x + (e.clientX - dragX.current) / 180));
      dragX.current = e.clientX;
    };
    const up = () => {
      dragging.current = false;
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  const dpr = useMemo<[number, number]>(
    () => (lowPower ? [1, 1.2] : compact ? [1, 1.6] : [1, 1.85]),
    [lowPower, compact],
  );
  // reduced transmission sampling keeps phones at 60fps without losing the look
  const quality = useMemo(
    () => ({ samples: compact ? 3 : 5, resolution: compact ? 160 : 256, motes: compact ? 70 : 118 }),
    [compact],
  );

  if (lowPower || failed) {
    return <StaticBottleFallback className="h-full w-full" />;
  }

  return (
    <div ref={hostRef} className="h-full w-full">
      {!mounted ? <StaticBottleFallback className="h-full w-full" /> : null}
      <Canvas
        dpr={dpr}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        camera={{ position: [0, 0.35, 5.4], fov: 34, near: 0.1, far: 60 }}
        style={{ opacity: mounted ? 1 : 0, transition: "opacity 900ms ease" }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        onError={() => setFailed(true)}
        frameloop={visible ? "always" : "never"}
      >
        <Suspense fallback={null}>
          <PerfumeBottle
            palette={activeProduct.palette}
            pointer={pointer}
            scroll={scrollRef}
            lowPower={lowPower}
            quality={quality}
          />
          <GoldMist count={compact ? 110 : 190} />
          <SmokeVeil />
          <AdaptiveDpr pixelated />
          <Preload all />
          <TransparentClear />
          <SceneReady />
        </Suspense>
      </Canvas>
    </div>
  );
}
