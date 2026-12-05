import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "@/components/Img";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { JsonLd } from "@/components/JsonLd";
import { ArticleBody, longDate } from "@/components/journal/ArticleBody";
import { siteUrl } from "@/config/site";
import { getContent } from "@/lib/cms";
import { absUrl, graph, orgId } from "@/lib/schema";

/**
 * A journal article from the CMS. Until the first is published there are none, and the route still needs one param to
 * prerender (Cache Components): it gets a placeholder that answers 404, as every unknown slug does (proxy.ts).
 */
export const generateStaticParams = async () => {
  const slugs = (await getContent()).articles.map((a) => ({ slug: a.slug }));
  return slugs.length ? slugs : [{ slug: "none" }];
};

type Props = { params: Promise<{ slug: string }> };

const articleFor = async (slug: string) => (await getContent()).articles.find((a) => a.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await articleFor((await params).slug);
  if (!a) return {};
  const title = a.seo?.title || `${a.title} · Citrine Journal`;
  const description = a.seo?.description || a.excerpt;
  const path = `/journal/${a.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title, description, url: path, publishedTime: a.date, ...(a.cover && { images: [{ url: a.cover.src, width: a.cover.width, height: a.cover.height, alt: a.cover.alt }] }) },
  };
}

// as the stay pages: all of it depends on the slug, so no <Suspense> fallback (route-segment-config/instant)
export const instant = false;

export default async function ArticlePage({ params }: Props) {
  const a = await articleFor((await params).slug);
  if (!a) notFound();
  const url = `${siteUrl}/journal/${a.slug}`;
  const schema = graph(
    { "@type": "Article", "@id": `${url}#article`, headline: a.title, description: a.excerpt, datePublished: a.date, url, publisher: { "@id": orgId }, ...(a.cover && { image: absUrl(a.cover.src) }) },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", item: `${siteUrl}/` },
        { name: "Journal", item: `${siteUrl}/journal` },
        { name: a.title, item: url },
      ].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
    },
  );
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="pt-(--nav-height-mobile) lg:pt-(--nav-height)">
        <article className="section">
          <div className="wrap legal">
            <header className="grid gap-5">
              <p className="eyebrow text-fg-muted">
                <a className="underline-offset-4 hover:underline" href="/journal">
                  Journal
                </a>{" "}
                · <time dateTime={a.date}>{longDate(a.date)}</time>
              </p>
              <h1 className="balance font-display text-h1 text-fg-primary">{a.title}</h1>
              <p className="text-body-lg text-fg-secondary">{a.excerpt}</p>
            </header>
            {a.cover && (
              <div className="relative aspect-3/2 w-full overflow-hidden rounded-card">
                <Image src={a.cover.src} alt={a.cover.alt} fill preload quality={85} sizes="(min-width: 800px) 760px, 92vw" className="object-cover" style={{ objectPosition: a.cover.position }} />
              </div>
            )}
            <ArticleBody body={a.body} />
            <p>
              <a className="text-link" href="/journal">
                <span aria-hidden="true">←</span> All of the journal
              </a>
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
      <EnquirySheet />
      <JsonLd data={schema} />
    </>
  );
}
