"use client";

import type Lenis from "lenis";

/**
 * A single shared handle to the Lenis instance (desktop only). Drawers and
 * overlays use lockScroll/unlockScroll so smooth scrolling never fights a
 * modal, and native scrolling is preserved everywhere else.
 */
let lenis: Lenis | null = null;
let locks = 0;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
  // A new instance (e.g. after a breakpoint or motion-preference change) must respect an open dialog.
  if (locks > 0) lenis?.stop();
}

export function getLenis(): Lenis | null {
  return lenis;
}

export function lockScroll() {
  locks += 1;
  if (locks > 1) return;
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.setProperty("--scrollbar-gap", `${scrollbar}px`);
  document.documentElement.dataset.scrollLocked = "true";
  lenis?.stop();
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  delete document.documentElement.dataset.scrollLocked;
  document.documentElement.style.removeProperty("--scrollbar-gap");
  lenis?.start();
}
