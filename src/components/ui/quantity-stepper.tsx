"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/lib/pricing";
import { cn } from "@/lib/cn";

type Props = {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  size?: "sm" | "md";
  className?: string;
};

export function QuantityStepper({ value, onChange, label, min = 1, size = "md", className }: Props) {
  const h = size === "sm" ? "h-10" : "h-12";
  const w = size === "sm" ? "w-10" : "w-12";
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex items-center border border-noir/25", h, className)}
    >
      <button
        type="button"
        className={cn("flex items-center justify-center transition-colors hover:bg-noir/5 disabled:opacity-35", h, w)}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label.replace(/^Quantity,?\s*/i, "")}`.trim()}
      >
        <Minus aria-hidden="true" size={14} strokeWidth={1.25} />
      </button>
      <output aria-live="polite" className="min-w-8 text-center text-ui tabular-nums">
        {value}
      </output>
      <button
        type="button"
        className={cn("flex items-center justify-center transition-colors hover:bg-noir/5 disabled:opacity-35", h, w)}
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY}
        aria-label={`Increase quantity of ${label.replace(/^Quantity,?\s*/i, "")}`.trim()}
      >
        <Plus aria-hidden="true" size={14} strokeWidth={1.25} />
      </button>
    </div>
  );
}
