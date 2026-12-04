"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { X } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { useUi } from "@/stores/ui";
import { primaryNav, siteConfig } from "@/lib/site";
import { Wordmark } from "@/components/ui/wordmark";
import { useHydrated } from "@/hooks/use-hydrated";
import { useWishlist } from "@/stores/wishlist";

const secondary = [
  { href: "/fragrance-finder", label: "Fragrance finder" },
  { href: "/products/discovery-set", label: "Discovery set" },
  { href: "/bag", label: "Bag" },
];

export function MobileMenu() {
  const hydrated = useHydrated();
  const savedCount = useWishlist((s) => s.slugs.length);
  const wishCount = hydrated ? savedCount : 0;
  const panel = useUi((s) => s.panel);
  const close = useUi((s) => s.close);
  const openPanel = useUi((s) => s.open);
  const pathname = usePathname();
  const open = panel === "menu";

  // Close after navigation completes.
  useEffect(() => {
    if (useUi.getState().panel === "menu") useUi.getState().close();
  }, [pathname]);

  return (
    <Sheet open={open} onClose={close} side="left" labelledBy="mobile-menu-title" tone="dark" className="max-w-none sm:max-w-[26rem]">
      <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-[var(--margin)]">
        <h2 id="mobile-menu-title" className="sr-only">
          Menu
        </h2>
        <Wordmark className="text-[1.375rem]" />
        <button type="button" onClick={close} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Close menu">
          <X aria-hidden="true" size={20} strokeWidth={1.25} />
        </button>
      </div>
      <nav aria-label="Mobile" className="flex flex-1 flex-col px-[var(--margin)] pb-10 pt-8">
        <ul className="flex flex-col gap-1">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className="font-display block py-2 text-[2.5rem] leading-[1.1] transition-colors hover:text-taupe"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/wishlist"
              onClick={close}
              className="font-display block py-2 text-[2.5rem] leading-[1.1] transition-colors hover:text-taupe"
            >
              Wishlist <span className="font-sans text-ui tabular-nums text-ivory/60">({wishCount})</span>
            </Link>
          </li>
        </ul>
        <ul className="mt-10 flex flex-col gap-3 border-t border-line-light pt-8 text-ui">
          <li>
            <button type="button" className="link-reveal py-1" onClick={() => openPanel("search")}>
              Search the collection
            </button>
          </li>
          {secondary.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={close} className="link-reveal py-1">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-auto pt-12 text-fine text-ivory/60">{siteConfig.disclaimer}</p>
      </nav>
    </Sheet>
  );
}
