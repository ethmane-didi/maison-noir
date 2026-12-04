"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll";

/**
 * Lenis on desktop pointers only, synchronised with GSAP's ticker so
 * ScrollTrigger reads the same scroll position. Touch devices and visitors
 * who prefer reduced motion keep native scrolling.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    const start = () => {
      if (lenis || reduce.matches || !desktop.matches) return;
      lenis = new Lenis({
        autoRaf: false,
        lerp: 0.12,
        smoothWheel: true,
        // Forms, drawers and anything marked data-lenis-prevent scroll natively.
        prevent: (node) =>
          node instanceof HTMLElement &&
          Boolean(node.closest("[data-lenis-prevent], textarea, select, [role='dialog']")),
      });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
    };

    const stop = () => {
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      tick = null;
      setLenis(null);
    };

    const onChange = () => {
      stop();
      start();
    };

    start();
    reduce.addEventListener("change", onChange);
    desktop.addEventListener("change", onChange);
    return () => {
      reduce.removeEventListener("change", onChange);
      desktop.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  // Recalculate trigger positions once the new route has laid out.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
