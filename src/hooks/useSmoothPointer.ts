"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring, type MotionValue } from "framer-motion";

type Listener = (x: number, y: number) => void;

const listeners = new Set<Listener>();
let attached = false;

function attach() {
  if (attached || typeof window === "undefined") return;
  attached = true;

  const emit = (e: PointerEvent) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    listeners.forEach((fn) => fn(x, y));
  };
  const reset = () => listeners.forEach((fn) => fn(0, 0));

  window.addEventListener("pointermove", emit, { passive: true });
  document.addEventListener("pointerleave", reset);
}

/**
 * Global pointer position in the range [-1, 1], smoothed with a spring.
 * One window listener is shared by every consumer — cheap enough to use in
 * as many components as you like.
 */
export function useSmoothPointer(stiffness = 110, damping = 26) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness, damping, mass: 0.35, restDelta: 0.0005 });
  const y = useSpring(rawY, { stiffness, damping, mass: 0.35, restDelta: 0.0005 });

  useEffect(() => {
    attach();
    const fn: Listener = (nx, ny) => {
      rawX.set(nx);
      rawY.set(ny);
    };
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }, [rawX, rawY]);

  return { x: x as MotionValue<number>, y: y as MotionValue<number> };
}
