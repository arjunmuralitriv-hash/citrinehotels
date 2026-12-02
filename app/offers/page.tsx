import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { OfferCard } from "@/components/offers/OfferCard";
import { JsonLd } from "@/components/JsonLd";
import { offersPage, visibleOffers } from "@/data/offers";
import { siteUrl } from "@/config/site";
import { graph, organization } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: offersPage.title },
  description: offersPage.description,
  alternates: { canonical: "/offers" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title: offersPage.title, description: offersPage.description, url: "/offers" },
};

const groups = [
  { kind: "offer", heading: "Offers" },
  { kind: "package", heading: "Packages" },
] as const;

/** Offers, then packages, from data/offers.ts. With nothing to show (only drafts, drafts off) there is no page. */
export default function Offers() {
  const shown = visibleOffers();
  if (!shown.length) notFound();
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="pt-(--nav-height-mobile) lg:pt-(--nav-height)">
        <div className="bg-surface-subtle">
          <div className="wrap py-16 lg:py-24">
            <div className="grid max-w-narrow gap-4">
              <h1 className="balance font-display text-h1 text-fg-primary">{offersPage.h1}</h1>
              <p className="text-body-lg text-fg-secondary">{offersPage.intro}</p>
            </div>
          </div>
        </div>
        {groups.map((g) => {
          const list = shown.filter((o) => o.kind === g.kind);
          if (!list.length) return null;
          return (
            <section key={g.kind} aria-labelledby={`${g.kind}s-title`} className="section border-t border-line-subtle first-of-type:border-t-0">
              <div className="wrap">
                <h2 id={`${g.kind}s-title`} className="mb-8 font-heading text-h2 text-fg-primary lg:mb-10">
                  {g.heading}
                </h2>
                <ul className="offer-grid" data-no-overlap>
                  {list.map((o) => (
                    <OfferCard key={o.id} offer={o} />
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </main>
      <SiteFooter />
      <EnquirySheet />
      <JsonLd
        data={graph(organization, {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: offersPage.h1, item: `${siteUrl}/offers` },
          ],
        })}
      />
    </>
  );
}
