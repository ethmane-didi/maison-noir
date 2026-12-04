import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Recovery state: a ruled, typographic block (Bodoni line, short copy, one clear action), never a boxed card. */
export function EmptyState({
  title,
  children,
  action,
  className,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("border-t border-noir pt-8", className)}>
      <h2 className="font-display text-[2rem] leading-[1.05] sm:text-[2.5rem]">{title}</h2>
      <div className="mt-4 max-w-md text-body text-noir/75">{children}</div>
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
