import Link from "next/link";
import { customerCare, siteConfig } from "@/lib/site";
import { Newsletter } from "./newsletter";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/collection", label: "The collection" },
      { href: "/products/discovery-set", label: "Discovery set" },
      { href: "/fragrance-finder", label: "Fragrance finder" },
      { href: "/wishlist", label: "Wishlist" },
      { href: "/bag", label: "Shopping bag" },
    ],
  },
  {
    title: "Maison",
    links: [
      { href: "/our-maison", label: "Our Maison" },
      { href: "/journal", label: "Journal" },
      { href: "/our-maison#atelier", label: "The atelier" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-noir text-ivory">
      <div className="shell pt-20 lg:pt-24">
        <Newsletter />

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line-light pt-12 md:grid-cols-4 lg:mt-24 lg:grid-cols-12">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <h2 className="eyebrow text-taupe">{col.title}</h2>
              <ul className="mt-5 flex flex-col gap-3 text-ui">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-reveal text-ivory/85 hover:text-ivory">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 md:col-span-1 lg:col-span-3 lg:col-start-6">
            <h2 className="eyebrow text-taupe">Delivery &amp; returns</h2>
            <ul className="mt-5 flex flex-col gap-3 text-ui text-ivory/75">
              {customerCare.delivery.slice(0, 2).map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>{customerCare.returns[0]}</li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1 lg:col-span-3 lg:col-start-10">
            <h2 className="eyebrow text-taupe">Customer care</h2>
            <address className="mt-5 flex flex-col gap-3 text-ui not-italic text-ivory/75">
              <span>Monday to Saturday, 10:00 – 18:00 CET</span>
              <span>{customerCare.contact}</span>
              <span className="text-ivory/55">Illustrative contact for a fictional house.</span>
            </address>
          </div>
        </div>
      </div>

      {/* Closing statement: the oversized wordmark, cropped by the page edge. */}
      <div aria-hidden="true" className="shell mt-16 select-none pb-6 lg:mt-20 lg:pb-8">
        <p className="wordmark text-center text-[clamp(2.75rem,11.4vw,10.5rem)] leading-[0.86] tracking-[0.01em] text-ivory/[0.94]">
          Maison Noir
        </p>
      </div>

      <div className="shell flex flex-col gap-3 border-t border-line-light py-6 text-fine text-ivory/60 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Maison Noir. A fictional fragrance house — a design &amp; development portfolio concept.</p>
        <p>No real products are sold, no payments are taken and nothing is shipped.</p>
      </div>
      <p className="sr-only">{siteConfig.disclaimer}</p>
    </footer>
  );
}
