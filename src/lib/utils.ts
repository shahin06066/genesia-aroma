import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const bdt = (n: number) =>
  `৳${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n)}`;

export const bdtPlain = (n: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const isFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Only genuine hardware limits should downgrade the 3D hero — screen size is
 * NOT a reason to swap the scene out (phones should still see the bottle).
 * The scene itself scales its own quality (dpr, sample counts, particle count).
 */
export const isLowPowerDevice = () => {
  if (typeof window === "undefined") return false;
  const cores = navigator.hardwareConcurrency ?? 8;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  return cores <= 2 || mem <= 2;
};

/** True when the GPU is software-rendered (SwiftShader) — the scene would crawl. */
export const isSoftwareGL = () => {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ||
      canvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return true;
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    return /swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
};

/** Mobile / compact viewport — used for quality tuning, not for hiding the scene. */
export const isCompactViewport = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 820px)").matches;
