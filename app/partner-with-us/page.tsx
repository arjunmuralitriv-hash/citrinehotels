import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { partnerPage as page } from "@/data/info-pages";

export const metadata: Metadata = {
  title: { absolute: page.seo.title },
  description: page.seo.description,
  alternates: { canonical: page.path },
  openGraph: { type: "website", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title: page.seo.title, description: page.seo.description, url: page.path, images: [{ url: page.hero.src }] },
};

export default function Page() {
  return <InfoPage page={page} />;
}
