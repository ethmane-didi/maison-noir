"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav } from "@/lib/site";
import { useWishlist } from "@/stores/wishlist";
import { useUi } from "@/stores/ui";
import { useHydrated } from "@/hooks/use-hydrated";
import { useResolvedBag } from "@/hooks/use-resolved-bag";
import { Wordmark } from "@/components/ui/wordmark";
import { cn } from "@/lib/cn";

/** Routes whose first screen is dark photography, where the header starts transparent. */
const IMMERSIVE_ROUTES = new Set(["/", "/our-maison"]);

export function Header() {
  const pathname = usePathname();
  const immersive = IMMERSIVE_ROUTES.has(pathname);
  const [scrolled, setScrolled] = useState(false);
  const hydrated = useHydrated();
  // Resolved lines, not raw entries: the count must match what the bag drawer shows.
  const { count: bagCount } = useResolvedBag();
  const wishCount = useWishlist((s) => s.slugs.length);
  const open = useUi((s) => s.open);
  const panel = useUi((s) => s.panel);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const transparent = immersive && !scrolled && panel !== "menu";
  const bag = hydrated ? bagCount : 0;
  const wish = hydrated ? wishCount : 0;

  const navLink = (active: boolean) =>
    cn("link-reveal py-2 text-ui", active && "bg-[length:100%_1px]");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,color,border-color] duration-500 ease-[var(--ease-maison)]",
        "pr-[var(--scrollbar-gap,0px)]",
        transparent
          ? "on-dark border-b border-transparent bg-transparent text-ivory"
          : "border-b border-line bg-ivory/95 text-noir backdrop-blur-sm supports-[backdrop-filter]:bg-ivory/88",
      )}
    >
      {/* Legibility veil over photography; fades out once the bar turns solid. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-noir/55 to-transparent transition-opacity duration-500",
          transparent ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="shell relative grid h-full grid-cols-[1fr_auto_1fr] items-center">
        {/* Left: primary navigation (desktop) / menu (mobile) */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {primaryNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} className={navLink(active)} aria-current={active ? "page" : undefined}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="lg:hidden">
          <button
            type="button"
            className="-ml-2 flex h-11 items-center px-2 text-ui"
            aria-haspopup="dialog"
            aria-expanded={panel === "menu"}
            onClick={() => open("menu")}
          >
            Menu
          </button>
        </div>

        <Link href="/" aria-label="Maison Noir, home" className="justify-self-center">
          <Wordmark className="text-[1.375rem] sm:text-[1.625rem] lg:text-[2rem]" />
        </Link>

        {/* Right: utilities */}
        <div className="flex items-center justify-end gap-4 sm:gap-5 lg:gap-8">
          <button
            type="button"
            className="link-reveal hidden h-11 text-ui min-[420px]:inline"
            aria-haspopup="dialog"
            onClick={() => open("search")}
          >
            Search
          </button>
          <Link
            href="/wishlist"
            className="link-reveal hidden text-ui lg:inline"
            aria-label={`Wishlist, ${wish} saved`}
          >
            Wishlist <span className="tabular-nums">({wish})</span>
          </Link>
          <button
            type="button"
            className="link-reveal h-11 whitespace-nowrap text-ui"
            aria-haspopup="dialog"
            data-bag-trigger
            aria-label={`Shopping bag, ${bag} ${bag === 1 ? "item" : "items"}`}
            onClick={() => open("bag")}
          >
            Bag <span className="tabular-nums">({bag})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
