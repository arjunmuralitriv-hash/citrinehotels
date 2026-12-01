import { NextResponse, type NextRequest } from "next/server";
import { stayPages } from "@/data/stays";

/**
 * A property without a page yet (data/stays.ts) must answer 404, not the not-found page with a 200: with Cache Components
 * the stays route can't set dynamicParams = false, and a notFound() inside a streamed page arrives after the 200.
 */
const slugs = new Set(stayPages.map((s) => s.slug));

export function proxy(req: NextRequest) {
  const slug = req.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(slug)) return NextResponse.rewrite(new URL("/_not-found", req.url), { status: 404 });
}

export const config = { matcher: "/stays/:slug" };
