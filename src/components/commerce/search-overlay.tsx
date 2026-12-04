"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useState, type KeyboardEvent } from "react";
import { Search, X } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { ButtonLink } from "@/components/ui/button";
import { useUi } from "@/stores/ui";
import { getDefaultSize, searchProducts } from "@/lib/products";
import { formatPrice } from "@/lib/pricing";
import { cn } from "@/lib/cn";

const SUGGESTIONS = ["Oud", "Iris", "Vetiver", "Vanilla", "Leather", "Amber"];

export function SearchOverlay() {
  const panel = useUi((s) => s.panel);
  const close = useUi((s) => s.close);
  const open = panel === "search";
  const router = useRouter();
  const pathname = usePathname();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  // Results are computed synchronously. The catalogue is tiny, and a deferred (transition-lane) render can be held
  // by a React view transition and then commit a stale value over the input, dropping keystrokes.
  const results = searchProducts(query);
  const trimmed = query.trim();

  useEffect(() => {
    if (useUi.getState().panel === "search") useUi.getState().close();
  }, [pathname]);

  // Each visit starts fresh.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setQuery("");
      setActive(-1);
    }
  }

  const update = (value: string) => {
    setQuery(value);
    setActive(-1);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (i <= 0 ? results.length - 1 : i - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = results[active >= 0 ? active : 0];
      router.push(`/products/${target.product.slug}`);
      close();
    }
  };

  return (
    <Sheet open={open} onClose={close} side="top" labelledBy="search-title">
      <div className="shell pb-10 pt-6 lg:pb-14 lg:pt-8">
        <div className="flex items-center justify-between">
          <h2 id="search-title" className="eyebrow text-noir/70">
            Search the collection
          </h2>
          <button type="button" onClick={close} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Close search">
            <X aria-hidden="true" size={20} strokeWidth={1.25} />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-4 border-b border-noir/40 pb-3 focus-within:border-amber">
          <Search aria-hidden="true" size={22} strokeWidth={1} className="shrink-0 text-noir/60" />
          <label htmlFor="site-search" className="sr-only">
            Search by fragrance, scent family, ingredient or note
          </label>
          <input
            id="site-search"
            data-autofocus
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            placeholder="Oud, iris, Blanc Silence…"
            value={query}
            onChange={(e) => update(e.target.value)}
            onKeyDown={onKeyDown}
            className="font-display min-w-0 flex-1 bg-transparent text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] leading-tight outline-none placeholder:text-noir/30 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button type="button" onClick={() => update("")} className="link-reveal shrink-0 text-ui">
              Clear
            </button>
          ) : null}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {trimmed ? `${results.length} ${results.length === 1 ? "result" : "results"} for ${trimmed}` : ""}
        </p>

        {!trimmed ? (
          <div className="mt-8">
            <p className="text-fine text-noir/65">Begin with a material</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => update(s)}
                    className="h-10 border border-noir/20 px-4 text-ui transition-colors hover:border-noir"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : results.length === 0 ? (
          <div className="mt-8 max-w-xl bg-stone p-6 sm:p-8">
            <p className="font-display text-[1.75rem] leading-tight">Not quite a match.</p>
            <p className="mt-3 text-ui text-noir/80">
              No results for “{trimmed}”. Try a fragrance name, an ingredient, or discover your scent.
            </p>
            <ButtonLink href="/fragrance-finder" className="mt-6 w-full" size="lg" onClick={close}>
              Find your fragrance
            </ButtonLink>
          </div>
        ) : null}

        <ul id={listId} role="listbox" aria-label="Search results" className="mt-8 grid gap-x-6 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
          {trimmed
            ? results.map(({ product, matchedOn }, index) => (
                <li key={product.id} id={`${listId}-${index}`} role="option" aria-selected={index === active}>
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={close}
                    tabIndex={-1}
                    onMouseEnter={() => setActive(index)}
                    className={cn(
                      "flex items-center gap-4 p-2 transition-colors",
                      index === active ? "bg-stone" : "hover:bg-ivory-deep",
                    )}
                  >
                    <span className="relative h-20 w-16 shrink-0 overflow-hidden bg-stone">
                      <Image src={product.image.src} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-ui uppercase tracking-[0.04em]">{product.name}</span>
                      <span className="truncate text-fine text-amber-deep">{matchedOn}</span>
                    </span>
                    <span className="text-ui tabular-nums">{formatPrice(getDefaultSize(product).price)}</span>
                  </Link>
                </li>
              ))
            : null}
        </ul>
        {trimmed && results.length > 0 ? (
          <p className="mt-6 text-fine text-noir/55">Use ↑ ↓ to move through results and Enter to open.</p>
        ) : null}
      </div>
    </Sheet>
  );
}
