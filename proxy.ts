import { NextResponse, type NextRequest } from "next/server";
import { fetchSitePages } from "@/lib/cms/fetch";

/**
 * A slug with no page (no stay page, team member, article or brand page in the CMS) must answer 404, not the not-found
 * page with a 200: with Cache Components a route can't set dynamicParams = false, and a notFound() inside a streamed page
 * arrives after the 200. The page list comes from the CMS (data/ without one), kept for a minute; a path not on it is
 * checked against a fresh list first (at most every 5 s), so a page published a moment ago is never turned away.
 */
let pages = new Set<string>();
let at = 0;
async function known(path: string) {
  const age = Date.now() - at;
  if (age > 60_000 || (!pages.has(path) && age > 5_000)) {
    try {
      pages = new Set(await fetchSitePages());
      at = Date.now();
    } catch {
      return true; // the CMS is unreachable: let the page itself decide rather than 404 everything
    }
  }
  return pages.has(path);
}

/** Top-level routes of their own: never the brand-page catch-all, so never checked here (lib/content.test.ts keeps it whole). */
export const ownRoutes = ["contact", "offers", "holidays", "our-team", "weddings-and-events", "privacy", "terms", "cookies", "cookie-settings", "rewards", "journal", "studio", "api", "stays"];

export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname.replace(/\/$/, "") || "/";
  const [, first, second, third] = path.split("/");
  const dynamic = third === undefined && (second !== undefined ? ["stays", "our-team", "journal"].includes(first) : !ownRoutes.includes(first));
  if (dynamic && !(await known(path))) return NextResponse.rewrite(new URL("/_not-found", req.url), { status: 404 });
}

// pages only: not files (a dot), Next's own paths, the API or the Studio
export const config = { matcher: ["/((?!_next|api|studio)[^/.]+)", "/(stays|our-team|journal)/:slug"] };
