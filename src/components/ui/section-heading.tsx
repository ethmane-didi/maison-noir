import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("eyebrow text-amber", className)}>{children}</p>;
}

/** Section index used to give the homepage an editorial rhythm: "01 — The collection". */
export function SectionIndex({ index, label, className }: { index: string; label: string; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 eyebrow", className)}>
      <span className="font-display text-base italic normal-case tracking-normal">{index}</span>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      <span>{label}</span>
    </p>
  );
}
