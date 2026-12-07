import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

export function pauseScroll() {
  instance?.stop();
}

export function resumeScroll() {
  instance?.start();
}
