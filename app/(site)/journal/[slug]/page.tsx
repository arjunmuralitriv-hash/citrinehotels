import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { PhotoHero } from "@/components/PhotoHero";
import { journalHero } from "@/data/content";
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
      <main id="main" tabIndex={-1}>
        <PhotoHero
          id="article-title"
          image={a.cover ?? journalHero}
          eyebrow={
            <>
              <a className="underline-offset-4 hover:underline" href="/journal">
                Journal
              </a>{" "}
              · <time dateTime={a.date}>{longDate(a.date)}</time>
            </>
          }
          title={a.title}
          intro={a.excerpt}
        />
        <article className="section" aria-labelledby="article-title">
          <div className="wrap legal">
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
