"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Shared motion language. Keep durations in step with the design system. */
export const MOTION = {
  ease: "power3.out",
  easeInOut: "power2.inOut",
  reveal: 0.7,
  drawer: 0.36,
  notes: 0.4,
  noteStagger: 0.06,
  rise: 16,
  parallax: 24,
} as const;

export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktopMotion: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
} as const;

export { gsap, ScrollTrigger, useGSAP };
