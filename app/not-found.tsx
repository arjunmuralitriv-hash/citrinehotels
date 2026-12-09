import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteDataProvider } from "@/components/SiteData";
import { siteDataOf } from "@/data/content";
import { getContent, getSite } from "@/lib/cms";

/** Every address with no page (the proxy rewrites them here with a 404): the site's own header and footer, and the way on. */
export default async function NotFound() {
  const { properties, pagePath } = await getSite();
  return (
    <SiteDataProvider data={siteDataOf(await getContent())}>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="section" style={{ paddingTop: "calc(var(--nav-height) + 64px)" }}>
        <div className="wrap grid gap-10">
          <div className="grid max-w-2xl gap-4">
            <h1 className="font-heading text-h1 text-fg-primary">This page isn&apos;t here</h1>
            <p className="text-body-lg text-fg-secondary">
              The address may have changed when the website was renewed. Every place to stay is listed below, or start from the home page.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/" className="btn btn-primary">Home page</Link>
              <Link href="/weddings-and-events" className="btn btn-secondary">Weddings & Events</Link>
              <Link href="/offers" className="btn btn-secondary">Offers & Packages</Link>
            </div>
          </div>
          <nav aria-labelledby="nf-stays" className="grid gap-4">
            <h2 id="nf-stays" className="font-heading text-h4 text-fg-primary">Places to stay</h2>
            <ul className="grid gap-x-8 gap-y-2" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 16rem), 1fr))" }} data-no-overlap>
              {properties.map((p) => {
                const href = pagePath(p);
                return (
                  href && (
                    <li key={p.slug}>
                      <Link href={href} className="underline-offset-4 hover:underline">
                        {p.name}
                      </Link>
                      <span className="text-body-sm text-fg-muted"> · {p.place}</span>
                    </li>
                  )
                );
              })}
            </ul>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </SiteDataProvider>
  );
}
