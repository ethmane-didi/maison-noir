"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/stores/wishlist";
import { useUi } from "@/stores/ui";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/cn";

type Props = {
  slug: string;
  name: string;
  variant?: "icon" | "text";
  className?: string;
  tone?: "light" | "dark";
};

export function WishlistButton({ slug, name, variant = "icon", className, tone = "light" }: Props) {
  const hydrated = useHydrated();
  const saved = useWishlist((s) => s.slugs.includes(slug)) && hydrated;
  const toggle = useWishlist((s) => s.toggle);
  const notify = useUi((s) => s.notify);

  const onClick = () => {
    const nowSaved = toggle(slug);
    notify({
      kind: "message",
      title: nowSaved ? "Saved to your wishlist." : "Removed from your wishlist.",
      body: nowSaved ? `${name} is waiting for you in your wishlist.` : `${name} is no longer saved.`,
    });
  };

  const label = saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`;

  if (variant === "text") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={saved}
        aria-label={label}
        className={cn("inline-flex h-12 items-center gap-2.5 text-ui", className)}
      >
        <Heart
          aria-hidden="true"
          size={16}
          strokeWidth={1.25}
          className={cn("transition-[fill,transform] duration-300", saved ? "scale-110 fill-current" : "fill-transparent")}
        />
        <span className="link-reveal">{saved ? "Saved to wishlist" : "Save to wishlist"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      aria-label={label}
      className={cn(
        "flex h-11 w-11 items-center justify-center transition-colors duration-300",
        tone === "dark" ? "text-ivory" : "text-noir",
        className,
      )}
    >
      <Heart
        aria-hidden="true"
        size={17}
        strokeWidth={1.25}
        className={cn("transition-[fill,transform] duration-300", saved ? "scale-110 fill-current" : "fill-transparent")}
      />
    </button>
  );
}
