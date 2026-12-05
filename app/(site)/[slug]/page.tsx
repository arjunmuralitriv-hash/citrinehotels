import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InfoPage } from "@/components/InfoPage";
import { getContent } from "@/lib/cms";

/**
 * Brand pages at /<slug> (data/info-pages.ts, or the CMS's "Page" documents): Our Story, Partner with us, and any page the
 * team adds, built from the same sections. Routes of their own (/offers, /our-team …) win over this one; an unknown slug
 * is a 404 (proxy.ts).
 */
export const generateStaticParams = async () => (await getContent()).infoPages.map((p) => ({ slug: p.path.slice(1) }));

type Props = { params: Promise<{ slug: string }> };

const pageFor = async (slug: string) => (await getContent()).infoPages.find((p) => p.path === `/${slug}`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await pageFor((await params).slug);
  if (!page) return {};
  return {
    title: { absolute: page.seo.title },
    description: page.seo.description,
    alternates: { canonical: page.path },
    openGraph: { type: "website", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title: page.seo.title, description: page.seo.description, url: page.path, images: [{ url: page.hero.src }] },
  };
}

// as the stay pages: all of it depends on the slug, so no <Suspense> fallback (route-segment-config/instant)
export const instant = false;

export default async function Page({ params }: Props) {
  const page = await pageFor((await params).slug);
  if (!page) notFound();
  return <InfoPage page={page} />;
}
