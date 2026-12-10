"use client";

import { useRef, useState, type ReactNode } from "react";
import { useDialog } from "@/hooks/use-dialog";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

type Side = "right" | "left" | "top";

type SheetProps = {
  open: boolean;
  onClose: () => void;
  side?: Side;
  /** id of the element that names the dialog */
  labelledBy: string;
  className?: string;
  children: ReactNode;
  tone?: "light" | "dark";
};

const hiddenFrom: Record<Side, gsap.TweenVars> = {
  right: { xPercent: 100 },
  left: { xPercent: -100 },
  top: { yPercent: -100 },
};

/**
 * Modal sheet. 360ms translate with a 40% noir scrim (design system: Bag
 * drawer); instant for reduced motion. Stays mounted so closing can animate,
 * but is inert and hidden from assistive technology while closed.
 */
export function Sheet({ open, onClose, side = "right", labelledBy, className, children, tone = "light" }: SheetProps) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(open);
  const [prevOpen, setPrevOpen] = useState(open);

  // Show immediately on open; hide only after the close animation finishes.
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setVisible(true);
  }

  useDialog(panel, open, onClose);

  useGSAP(
    () => {
      if (!visible) return;
      // Reopening mid-close (or closing mid-open) must cancel the running tweens, otherwise
      // the stale close tween's onComplete hides a sheet that is open again.
      gsap.killTweensOf([scrim.current, panel.current]);
      const duration = prefersReducedMotion() ? 0 : MOTION.drawer;
      if (open) {
        gsap.fromTo(scrim.current, { autoAlpha: 0 }, { autoAlpha: 1, duration, ease: "power1.out" });
        gsap.fromTo(
          panel.current,
          { ...hiddenFrom[side] },
          { xPercent: 0, yPercent: 0, duration, ease: MOTION.ease },
        );
      } else {
        gsap.to(scrim.current, { autoAlpha: 0, duration: duration * 0.8, ease: "power1.in" });
        gsap.to(panel.current, {
          ...hiddenFrom[side],
          duration: duration * 0.8,
          ease: "power2.in",
          onComplete: () => setVisible(false),
        });
      }
    },
    { dependencies: [open, visible], scope: root },
  );

  return (
    <div
      ref={root}
      className={cn("fixed inset-0 z-[70]", !visible && "invisible")}
      inert={!open}
      aria-hidden={!visible || undefined}
    >
      <div ref={scrim} className="scrim absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        data-lenis-prevent
        className={cn(
          "absolute flex flex-col overflow-y-auto overscroll-contain outline-none",
          tone === "dark" ? "on-dark bg-noir text-ivory" : "bg-ivory text-noir",
          side === "right" && "inset-y-0 right-0 w-full max-w-[30rem]",
          side === "left" && "inset-y-0 left-0 w-full max-w-[26rem]",
          side === "top" && "inset-x-0 top-0 max-h-[100dvh]",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
