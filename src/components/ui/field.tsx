import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type FieldProps = ComponentProps<"input"> & {
  label: string;
  error?: string;
  hint?: ReactNode;
  tone?: "light" | "dark";
};

/** Always-visible labels, 2px amber focus, inline error text (design system: Forms). */
export function Field({ label, error, hint, tone = "light", className, id, ...props }: FieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={inputId} className={cn("text-fine", tone === "dark" ? "text-ivory/80" : "text-noir")}>
        {label}
        {props.required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "h-12 w-full border bg-transparent px-4 text-ui outline-none transition-[border-color,box-shadow] duration-200",
          "focus-visible:outline-none focus:border-amber focus:shadow-[inset_0_0_0_1px_var(--color-amber)]",
          tone === "dark"
            ? "border-ivory/30 text-ivory placeholder:text-ivory/45"
            : "border-noir/25 text-noir placeholder:text-amber/70",
          error && "border-amber shadow-[inset_0_0_0_1px_var(--color-amber)]",
        )}
        {...props}
      />
      {hint && !error ? (
        <p id={hintId} className={cn("text-fine", tone === "dark" ? "text-ivory/60" : "text-noir/60")}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={cn("text-fine", tone === "dark" ? "text-taupe" : "text-amber-deep")}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
