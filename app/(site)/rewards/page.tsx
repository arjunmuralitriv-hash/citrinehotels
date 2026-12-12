import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { PhotoHero } from "@/components/PhotoHero";
import { journalHero } from "@/data/content";

export const metadata: Metadata = {
  title: { absolute: "Citrine Rewards · Citrine Hotels and Resorts" },
  description: "Citrine Rewards: details coming soon.",
  alternates: { canonical: "/rewards" },
};

/** Citrine Rewards (user, 2026-12-13): the tab goes live now; the client sends the programme's content later. Say nothing about it until then. */
export default function Rewards() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <PhotoHero id="rewards-title" image={journalHero} title="Citrine Rewards" intro="Details are coming soon.">
          <EnquireLink property="" href="/#plan-your-stay" className="btn btn-secondary">
            Plan your stay
          </EnquireLink>
        </PhotoHero>
      </main>
      <SiteFooter />
      <EnquirySheet />
    </>
  );
}
