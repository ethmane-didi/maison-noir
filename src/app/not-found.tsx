import Image from "next/image";
import { ButtonLink, ArrowLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="shell grid min-h-[80vh] items-center gap-10 pb-20 pt-[calc(var(--header-h)+4rem)] lg:grid-cols-12">
      <div className="lg:col-span-6">
        <p className="eyebrow text-amber">Error 404</p>
        <h1 className="font-display mt-5 text-display">
          This trail has faded.
        </h1>
        <p className="mt-6 max-w-md text-lede text-noir/80">
          The page you were looking for is no longer here — or never was. Perhaps the scent you are after lives elsewhere in the house.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <ButtonLink href="/collection" size="lg">
            Explore the collection
          </ButtonLink>
          <ArrowLink href="/fragrance-finder" arrow="→">
            Find your fragrance
          </ArrowLink>
        </div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden bg-stone lg:col-span-5 lg:col-start-8">
        <Image
          src="/images/editorial/paper-trail.jpg"
          alt="A single ribbon of white paper fading into soft light"
          fill
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
