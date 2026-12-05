import { getSite } from "@/lib/cms";

/**
 * An internal link to a page of this site. It renders only while that page exists (data/pages.ts sitePages); until then
 * it renders `fallback` (nothing by default; breadcrumbs pass the label as plain text), so no link on the site 404s.
 */
export async function PageLink({ href, fallback = null, ...rest }: React.ComponentProps<"a"> & { href: string; fallback?: React.ReactNode }) {
  return (await getSite()).pageExists(href) ? <a href={href} {...rest} /> : <>{fallback}</>;
}
