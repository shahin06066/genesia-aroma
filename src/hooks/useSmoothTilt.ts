"use client";

import { useCallback, useEffect, useRef } from "react";

interface TiltOptions {
  /** max rotation in degrees */
  max?: number;
  /** lift in px on hover */
  lift?: number;
  /** 0–1, share of the gap closed per frame (lower = silkier) */
  damping?: number;
  /** scale applied while hovered */
  scale?: number;
  disabled?: boolean;
}

/**
 * Pointer-driven 3D tilt that eases toward its target every frame instead of
 * snapping on each mousemove. The rAF loop only runs while the pointer is over
 * the element (plus a short settle), so idle cards cost nothing.
 */
export function useSmoothTilt<T extends HTMLElement = HTMLDivElement>(
  options: TiltOptions = {},
) {
  const { max = 10, lift = 6, damping = 0.12, scale = 1.015, disabled = false } = options;

  const tiltRef = useRef<T | null>(null);
  const startRef = useRef<(() => void) | null>(null);
  const hovering = useRef(false);

  // animated + target values, mutated inside the rAF loop
  const anim = useRef({
    tx: 0, ty: 0, tz: 0, ts: 1, tmx: 50, tmy: 50,
    cx: 0, cy: 0, cz: 0, cs: 1, cmx: 50, cmy: 50,
  });

  const cfg = useRef({ damping, max, lift, scale, disabled });
  useEffect(() => {
    cfg.current = { damping, max, lift, scale, disabled };
  }, [damping, max, lift, scale, disabled]);

  useEffect(() => {
    let raf = 0;
    let running = false;

    const loop = () => {
      const el = tiltRef.current;
      const a = anim.current;
      const k = cfg.current.damping;

      a.cx += (a.tx - a.cx) * k;
      a.cy += (a.ty - a.cy) * k;
      a.cz += (a.tz - a.cz) * k;
      a.cs += (a.ts - a.cs) * k;
      a.cmx += (a.tmx - a.cmx) * k;
      a.cmy += (a.tmy - a.cmy) * k;

      if (el) {
        el.style.transform =
          `perspective(1100px) rotateX(${a.cy.toFixed(3)}deg) rotateY(${a.cx.toFixed(3)}deg) ` +
          `translate3d(0, ${a.cz.toFixed(2)}px, 0) scale(${a.cs.toFixed(4)})`;
        el.style.setProperty("--mx", `${a.cmx.toFixed(1)}%`);
        el.style.setProperty("--my", `${a.cmy.toFixed(1)}%`);
      }

      const settled =
        Math.abs(a.tx - a.cx) < 0.01 &&
        Math.abs(a.ty - a.cy) < 0.01 &&
        Math.abs(a.tz - a.cz) < 0.02 &&
        Math.abs(a.ts - a.cs) < 0.0004;

      if (!hovering.current && settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    startRef.current = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    return () => {
      cancelAnimationFrame(raf);
      startRef.current = null;
    };
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent<T>) => {
    if (cfg.current.disabled || e.pointerType === "touch") return;
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const a = anim.current;
    a.tx = (px - 0.5) * 2 * cfg.current.max;
    a.ty = -(py - 0.5) * 2 * cfg.current.max;
    a.tz = -cfg.current.lift;
    a.ts = cfg.current.scale;
    a.tmx = px * 100;
    a.tmy = py * 100;
    hovering.current = true;
    startRef.current?.();
  }, []);

  const onPointerEnter = useCallback(() => {
    if (cfg.current.disabled) return;
    hovering.current = true;
    startRef.current?.();
  }, []);

  const onPointerLeave = useCallback(() => {
    const a = anim.current;
    a.tx = 0;
    a.ty = 0;
    a.tz = 0;
    a.ts = 1;
    a.tmx = 50;
    a.tmy = 50;
    hovering.current = false;
    startRef.current?.();
  }, []);

  return { tiltRef, onPointerMove, onPointerEnter, onPointerLeave };
}
