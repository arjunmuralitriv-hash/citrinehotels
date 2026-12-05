import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "@/components/Img";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { getContent } from "@/lib/cms";
import { longDate } from "@/components/journal/ArticleBody";

export const metadata: Metadata = {
  title: { absolute: "Journal · Citrine Hotels and Resorts" },
  description: "Guides and stories from Citrine's places to stay.",
  alternates: { canonical: "/journal" },
};

/** Every article from the CMS, newest first. Nothing links here until one is published (data/content.ts sitePagesOf). */
export default async function Journal() {
  const { articles } = await getContent();
  if (!articles.length) notFound();
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="pt-(--nav-height-mobile) lg:pt-(--nav-height)">
        <section className="section" aria-labelledby="journal-title">
          <div className="wrap grid gap-12">
            <header className="grid max-w-narrow gap-4">
              <p className="eyebrow text-fg-muted">Journal</p>
              <h1 id="journal-title" className="balance font-display text-h1 text-fg-primary">
                From the journal
              </h1>
            </header>
            <ul className="info-cards" data-no-overlap>
              {articles.map((a) => (
                <li key={a.slug}>
                  {a.cover && (
                    <div className="relative aspect-3/2 w-full overflow-hidden rounded-card">
                      <Image src={a.cover.src} alt={a.cover.alt} fill sizes="(min-width: 1024px) 380px, 92vw" className="object-cover" style={{ objectPosition: a.cover.position }} />
                    </div>
                  )}
                  <p className="text-body-sm text-fg-muted">
                    <time dateTime={a.date}>{longDate(a.date)}</time>
                  </p>
                  <h2 className="font-heading text-h4 text-fg-primary">
                    <a className="underline-offset-4 hover:underline" href={`/journal/${a.slug}`}>
                      {a.title}
                    </a>
                  </h2>
                  <p className="text-body text-fg-secondary">{a.excerpt}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
      <EnquirySheet />
    </>
  );
}
