import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { SignatureCollection } from "@/components/sections/signature-collection";
import { FeaturedFragrance } from "@/components/sections/featured-fragrance";
import { ArtOfFragrance } from "@/components/sections/art-of-fragrance";
import { FourFinishes } from "@/components/sections/four-finishes";
import { DiscoverySet } from "@/components/sections/discovery-set";
import { FinderBand } from "@/components/sections/finder-band";
import { JournalPreview } from "@/components/sections/journal-preview";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/icon.svg"),
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Hero />
      <SignatureCollection />
      <FeaturedFragrance />
      <ArtOfFragrance />
      <FourFinishes />
      <DiscoverySet />
      <JournalPreview />
      <FinderBand />
    </>
  );
}
