"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * Editorial photograph parallax: desktop only, at most 24px of travel,
 * scrubbed to scroll and inert outside the viewport. Reduced motion keeps a
 * static crop.
 */
export function Parallax({
  children,
  className,
  amount = MOTION.parallax,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        gsap.fromTo(
          inner.current,
          { y: -amount, scale: 1.06 },
          {
            y: amount,
            scale: 1.06,
            ease: "none",
            scrollTrigger: { trigger: outer.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: outer },
  );

  return (
    <div ref={outer} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0 will-change-transform">
        {children}
      </div>
    </div>
  );
}
