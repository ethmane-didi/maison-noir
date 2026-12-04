import Link from "next/link";

/** A quiet, typographic invitation to the consultation: no banner, no box. */
export function FinderBand() {
  return (
    <section aria-labelledby="finder-band-title" className="shell pb-20 lg:pb-28">
      <div className="grid-editorial items-end gap-y-8 border-t border-noir pt-10 lg:pt-14">
        <h2
          id="finder-band-title"
          className="font-display col-span-4 text-[clamp(2rem,1.4rem+2.6vw,3.75rem)] leading-[1.02] tracking-[-0.015em] md:col-span-6 lg:col-span-7"
        >
          Not sure where to begin?
        </h2>
        <div className="col-span-4 md:col-span-2 lg:col-span-3 lg:col-start-10">
          <p className="text-ui text-noir/70">Four questions, about two minutes. A recommendation, and the reasons for it.</p>
          <Link href="/fragrance-finder" className="group mt-4 inline-flex items-baseline gap-2 text-base">
            <span className="link-underline">Begin the consultation</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
