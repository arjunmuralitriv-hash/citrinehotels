import type { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";
import { CMS_TAG } from "@/lib/cms";

/**
 * Sanity's publish webhook (docs/cms-setup.md): a signed POST on every publish, unpublish or delete. The signature is
 * checked against SANITY_REVALIDATE_SECRET; then every page built from the CMS is rebuilt on its next visit (expire: 0,
 * so nobody is served the old version after a publish). One tag for all content: a hotel site is small, and a new
 * property touches the lists, the nav, the footer and the sitemap at once.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ message: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 });
  try {
    // waits a moment for the published document to be readable before the pages refetch it
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret, true);
    if (!isValidSignature) return Response.json({ message: "Invalid signature" }, { status: 401 });
    revalidateTag(CMS_TAG, { expire: 0 });
    return Response.json({ revalidated: true, type: body?._type ?? null, now: Date.now() });
  } catch {
    // no parser detail to an unsigned caller
    return Response.json({ message: "Bad request" }, { status: 400 });
  }
}
