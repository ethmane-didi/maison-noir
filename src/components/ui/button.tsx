import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "amber" | "stone" | "outline" | "ivory" | "ghost";
type Size = "md" | "lg" | "sm";

const base =
  "relative inline-flex select-none items-center justify-center gap-3 whitespace-nowrap text-ui tracking-[0.01em] transition-[background-color,color,border-color,opacity] duration-300 ease-[var(--ease-maison)] disabled:cursor-not-allowed disabled:opacity-45";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-noir text-ivory hover:bg-amber-deep",
  amber: "bg-amber text-ivory hover:bg-amber-deep",
  stone: "bg-stone text-noir hover:bg-taupe",
  outline: "border border-noir/80 text-noir hover:bg-noir hover:text-ivory",
  ivory: "bg-ivory text-noir hover:bg-stone",
  ghost: "text-current hover:opacity-70",
};

const sizes: Record<Size, string> = {
  sm: "h-11 px-5",
  md: "h-12 px-7",
  lg: "h-[3.25rem] px-8",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: Size };

export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: Size };

export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}

/** Editorial text link: "Discover fragrance ↗". */
export function ArrowLink({
  children,
  className,
  arrow = "↗",
  ...props
}: ComponentProps<typeof Link> & { children: ReactNode; arrow?: string }) {
  return (
    <Link className={cn("group/arrow inline-flex items-baseline gap-1.5 text-ui", className)} {...props}>
      <span className="link-underline">{children}</span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 ease-[var(--ease-maison)] group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5"
      >
        {arrow}
      </span>
    </Link>
  );
}
