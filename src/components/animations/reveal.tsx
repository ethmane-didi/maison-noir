"use client";

import { useRef, type ElementType, type ReactNode, type ComponentPropsWithoutRef } from "react";
import { gsap, MOTION, MQ, useGSAP } from "@/lib/gsap";

type RevealProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
  /** Stagger between [data-reveal] children, in seconds. */
  stagger?: number;
  start?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

/**
 * Scroll-triggered entrance: opacity plus a 16px rise, once. Animates
 * descendants marked [data-reveal], or the wrapper itself when there are
 * none. Content is never hidden for reduced-motion visitors because the
 * animation is only registered inside a no-preference media query.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  children,
  className,
  stagger = 0.09,
  start = "top 88%",
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const marked = root.querySelectorAll<HTMLElement>("[data-reveal]");
        const targets = marked.length ? Array.from(marked) : [root];
        gsap.from(targets, {
          autoAlpha: 0,
          y: MOTION.rise,
          duration: MOTION.reveal,
          ease: MOTION.ease,
          stagger,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: root, start, once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
