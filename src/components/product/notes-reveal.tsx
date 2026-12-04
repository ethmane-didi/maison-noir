"use client";

import { useRef } from "react";
import type { NotePyramid } from "@/lib/products";
import { gsap, MOTION, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

const TIERS: { key: keyof NotePyramid; label: string; hint: string }[] = [
  { key: "top", label: "Top", hint: "The first impression" },
  { key: "heart", label: "Heart", hint: "After a few minutes" },
  { key: "base", label: "Base", hint: "What lingers" },
];

/** Top, heart and base notes revealed 60ms apart, once; all text stays in reading order. */
export function NotesReveal({ notes, tone = "light" }: { notes: NotePyramid; tone?: "light" | "dark" }) {
  const ref = useRef<HTMLDListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-tier]", {
          autoAlpha: 0,
          y: 12,
          duration: MOTION.notes,
          stagger: MOTION.noteStagger,
          ease: MOTION.ease,
          clearProps: "all",
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <dl ref={ref} className="grid gap-px sm:grid-cols-3">
      {TIERS.map((tier) => (
        <div
          key={tier.key}
          data-tier
          className={cn(
            "flex flex-col gap-3 border-t py-5 sm:pr-6",
            tone === "dark" ? "border-line-light" : "border-line",
          )}
        >
          <dt className={cn("eyebrow", tone === "dark" ? "text-taupe" : "text-amber")}>{tier.label} notes</dt>
          <dd className="font-display text-[1.375rem] leading-snug">{notes[tier.key].join(", ")}</dd>
          <dd className={cn("text-fine", tone === "dark" ? "text-ivory/65" : "text-noir/60")}>{tier.hint}</dd>
        </div>
      ))}
    </dl>
  );
}
