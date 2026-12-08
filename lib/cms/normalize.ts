/**
 * Turns the documents Sanity returns into data/content.ts's Content. Sanity's fields are named after the TypeScript
 * types, so most values pass through; this only undoes Sanity's own shapes: slugs ({ current }), references (to the
 * referenced property's slug), image assets (to SiteImage's src, width and height, from the asset id), section kinds
 * (an array member's type `kind_text` → kind "text") and the `_key`/`_type` bookkeeping. Pure, so it is tested
 * (lib/cms.test.ts) and runs the same in the proxy, the server and the seed check.
 */
import type { Content } from "../../data/content.ts";
import { homeCopy } from "../../data/home.ts";
import { youtubeId } from "../youtube.ts";

type Doc = Record<string, unknown> & { _id: string; _type: string };
export type RawContent = { home?: Doc | null; properties: Doc[]; team: Doc[]; offers: Doc[]; faqs: Doc[]; infoPages: Doc[]; articles: Doc[]; jobs?: Doc[] };

export type ImageHost = { projectId: string; dataset: string };

// image-<hash>-<width>x<height>-<ext>, Sanity's asset id: the URL and the size need no second request
const assetId = /^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** An image asset id's CDN URL and size, or undefined for anything else. */
export function assetImage(ref: string, host: ImageHost) {
  const m = assetId.exec(ref);
  if (!m) return undefined;
  const [, hash, w, h, ext] = m;
  return { src: `https://cdn.sanity.io/images/${host.projectId}/${host.dataset}/${hash}-${w}x${h}.${ext}`, width: Number(w), height: Number(h) };
}

/** Deep-maps one value; `slugs` maps a document id to its slug, for references. */
export function clean(v: unknown, host: ImageHost, slugs: Map<string, string>): unknown {
  if (Array.isArray(v)) return v.map((x) => clean(x, host, slugs)).filter((x) => x !== undefined);
  if (!isObj(v)) return v;
  if (v._type === "slug") return v.current;
  if (typeof v._ref === "string") return slugs.get(v._ref.replace(/^drafts\./, ""));
  const out: Record<string, unknown> = {};
  if (typeof v._type === "string" && v._type.startsWith("kind_")) out.kind = v._type.slice(5);
  const asset = isObj(v.asset) && typeof v.asset._ref === "string" ? assetImage(v.asset._ref, host) : undefined;
  if (isObj(v.asset) && !asset) return undefined; // an image field whose upload has not finished: leave the photo out
  // the whole photo, framed only by the developer's position fields: a focal point or crop is ignored (user, 2026-12-08)
  if (asset) Object.assign(out, asset);
  for (const [k, x] of Object.entries(v)) {
    if (k.startsWith("_") || k === "asset" || k === "hotspot" || k === "crop" || k === "media") continue;
    // editors paste a whole YouTube link; the site needs only the id
    const c = k === "youtubeId" && typeof x === "string" ? youtubeId(x) : clean(x, host, slugs);
    if (c !== undefined && c !== null) out[k] = c;
  }
  return out;
}

const slugOf = (d: Doc) => (isObj(d.slug) ? String(d.slug.current) : "");

/** Properties stay grouped country, then region, in the order the team sets, whatever order the numbers are typed in. */
export function grouped<T extends { country: string; region: string }>(list: T[]): T[] {
  const first = (key: (p: T) => string) => {
    const m = new Map<string, number>();
    list.forEach((p, i) => m.has(key(p)) || m.set(key(p), i));
    return m;
  };
  const country = first((p) => p.country);
  const region = first((p) => `${p.country}|${p.region}`);
  return list
    .map((p, i) => ({ p, i }))
    .sort((a, b) => country.get(a.p.country)! - country.get(b.p.country)! || region.get(`${a.p.country}|${a.p.region}`)! - region.get(`${b.p.country}|${b.p.region}`)! || a.i - b.i)
    .map((x) => x.p);
}

/** Sanity documents (already sorted by their `order` field) → Content. */
export function toContent(raw: RawContent, host: ImageHost): Content {
  const slugs = new Map([...raw.properties, ...raw.team, ...raw.offers, ...raw.infoPages, ...raw.articles, ...(raw.jobs ?? [])].map((d) => [d._id.replace(/^drafts\./, ""), slugOf(d)]));
  const c = <T,>(v: unknown) => clean(v, host, slugs) as T;
  type P = Content["properties"][number] & { page?: object; comingSoon?: object; venue?: object; reviews?: object; gallery?: Content["galleries"][string]; amenities?: Content["amenities"][string]; order?: number; venueOnly?: boolean };
  const all = grouped(c<P[]>(raw.properties));
  // "Weddings & events only": listed on the venue pages and nowhere else (no stay page, lists, nav or sitemap)
  const props = all.filter((p) => !p.venueOnly);
  const card = ({ page, comingSoon, venue, reviews, gallery, amenities, order, venueOnly, ...p }: P) => p;
  const withSlug = <K extends keyof P>(k: K) => props.flatMap((p) => (p[k] ? [{ ...(p[k] as object), slug: p.slug }] : []));
  const bySlug = <K extends keyof P>(k: K) => Object.fromEntries(props.flatMap((p) => (p[k] ? [[p.slug, p[k]]] : [])));
  // the Homepage document, section by section over the files' copy, so a section not yet filled in still reads well
  const home = raw.home ? c<Partial<Content["home"]>>(raw.home) : {};
  return {
    home: { ...homeCopy, ...Object.fromEntries(Object.entries(home).filter(([k]) => k in homeCopy)) } as Content["home"],
    properties: props.map(card),
    // lists the types require but an editor may leave empty, which Sanity then leaves out
    stayPages: (withSlug("page") as Content["stayPages"]).map((x) => ({ ...x, intro: x.intro ?? [], faqs: x.faqs ?? [] })),
    // a property with a full page is not also "coming soon"
    comingSoon: (props.flatMap((p) => (p.comingSoon && !p.page ? [{ ...p.comingSoon, slug: p.slug }] : [])) as Content["comingSoon"]).map((x) => ({
      ...x,
      meanwhile: { ...x.meanwhile, slugs: x.meanwhile?.slugs ?? [] },
      expect: { ...x.expect, items: x.expect?.items ?? [] },
    })),
    eventVenues: (all.flatMap((p) => (p.venue ? [{ ...p.venue, slug: p.slug, ...(p.venueOnly && { venueOnly: card(p) }) }] : [])) as Content["eventVenues"]).map((v) => ({ ...v, occasions: v.occasions ?? [], spaces: v.spaces ?? [], facts: v.facts ?? [], glance: v.glance ?? {}, blurb: v.blurb ?? {} })),
    reviews: bySlug("reviews"),
    galleries: bySlug("gallery"),
    amenities: bySlug("amenities"),
    team: c<(Content["team"][number] & { order?: number })[]>(raw.team).map(({ order, ...m }) => m),
    offers: c<(Content["offers"][number] & { slug?: string; order?: number })[]>(raw.offers).map(({ slug, order, ...o }) => ({ ...o, id: slug ?? o.id, includes: o.includes ?? [], live: o.live ?? false })),
    faqs: c<Content["faqs"]>(raw.faqs).map(({ q, a }) => ({ q, a })),
    infoPages: c<(Omit<Content["infoPages"][number], "path"> & { slug: string })[]>(raw.infoPages).map(({ slug, ...p }) => ({
      ...p,
      path: `/${slug}`,
      // the "ask" band's button: a link, or the enquiry sheet
      sections: (p.sections ?? []).map((s) => (s.kind === "ask" && typeof s.cta === "object" && (s.cta as { enquire?: boolean }).enquire ? { ...s, cta: "enquire" as const } : s)),
    })),
    // Portable Text keeps its own _type/_key shape (the renderer needs it); only its images are resolved, by the renderer
    jobs: c<(Content["jobs"][number] & { slug?: string })[]>(raw.jobs ?? []).map(({ slug, ...j }) => ({ ...j, id: slug ?? j.id, responsibilities: j.responsibilities ?? [], requirements: j.requirements ?? [], live: j.live ?? false })),
    articles: raw.articles.map(({ body, ...a }) => ({ ...c<Omit<Content["articles"][number], "body">>(a), body: (body ?? []) as Content["articles"][number]["body"] })),
  };
}
