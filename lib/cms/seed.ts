/**
 * The reverse of lib/cms/normalize.ts: today's data/ content (a Content) as Sanity documents, for the first import
 * (scripts/cms-seed.ts). lib/cms.test.ts checks that toContent(toDocuments(localContent)) gives localContent back, so the
 * import loses nothing.
 */
import type { Content } from "../../data/content.ts";

export type Doc = Record<string, unknown> & { _id: string; _type: string };
type Img = { src: string; width?: number; height?: number; alt?: string; [k: string]: unknown };
/** How a photo is written: an upload from public/ for a real dataset, or kept as a path for a local test dataset. */
export type ImageWriter = (img: Img, type: "siteImage" | "galleryPhoto") => Record<string, unknown>;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isImg = (v: Record<string, unknown>): v is Img => typeof v.src === "string" && typeof v.width === "number";

export const propertyId = (slug: string) => `property-${slug}`;
const ref = (slug: string) => ({ _type: "reference", _ref: propertyId(slug) });
const slug = (current: string) => ({ _type: "slug", current });

/** Deep: photos to image fields, and `_key` on every object in an array (Sanity needs one). */
function sanitize(v: unknown, image: ImageWriter, key?: string): unknown {
  if (Array.isArray(v)) return v.map((x, i) => sanitize(x, image, `k${i}`));
  if (!isObj(v)) return v;
  const keyed = key ? { _key: key } : {};
  if (isImg(v)) return { ...keyed, ...image(v, typeof v.category === "string" ? "galleryPhoto" : "siteImage") };
  const out: Record<string, unknown> = { ...keyed };
  for (const [k, x] of Object.entries(v)) {
    if (x === undefined) continue;
    out[k] = sanitize(x, image);
  }
  return out;
}

export function toDocuments(c: Content, image: ImageWriter): Doc[] {
  const s = (v: unknown) => sanitize(v, image) as Record<string, unknown>;
  const without = <T extends object>(o: T, k: string) => Object.fromEntries(Object.entries(o).filter(([key]) => key !== k));
  const properties = c.properties.map((p, i): Doc => {
    const stay = c.stayPages.find((x) => x.slug === p.slug);
    const soon = c.comingSoon.find((x) => x.slug === p.slug);
    const venue = c.eventVenues.find((x) => x.slug === p.slug);
    const page = stay && s(without(stay, "slug"));
    if (page && stay?.alsoIn) page.alsoIn = { ...s(stay.alsoIn), items: stay.alsoIn.items.map((x, k) => ({ _key: `k${k}`, slug: ref(x.slug), text: x.text })) };
    const comingSoon = soon && { ...s(without(soon, "slug")), meanwhile: { ...s(soon.meanwhile), slugs: soon.meanwhile.slugs.map((x, k) => ({ _key: `k${k}`, ...ref(x) })) } };
    return {
      _id: propertyId(p.slug),
      _type: "property",
      ...s(without(p, "slug")),
      slug: slug(p.slug),
      order: i + 1,
      ...(p.coordinates && { coordinates: { _type: "geopoint", ...p.coordinates } }),
      ...(c.amenities[p.slug] && { amenities: c.amenities[p.slug] }),
      ...(page && { page }),
      ...(comingSoon && { comingSoon }),
      ...(venue && { venue: s(without(venue, "slug")) }),
      ...(c.reviews[p.slug] && { reviews: s(c.reviews[p.slug]) }),
      ...(c.galleries[p.slug]?.length && { gallery: s(c.galleries[p.slug]) }),
    };
  });
  const team = c.team.map((m, i): Doc => ({ _id: `teamMember-${m.slug}`, _type: "teamMember", ...s(without(m, "slug")), slug: slug(m.slug), order: i + 1 }));
  const offers = c.offers.map((o, i): Doc => ({ _id: `offer-${o.id}`, _type: "offer", ...s(without(without(o, "id"), "property")), slug: slug(o.id), order: i + 1, ...(o.property && { property: ref(o.property) }) }));
  const faqs = c.faqs.map((f, i): Doc => ({ _id: `faq-${i + 1}`, _type: "faq", q: f.q, a: f.a, order: i + 1 }));
  const infoPages = c.infoPages.map((p): Doc => {
    const { path, hero, sections, ...rest } = p;
    return {
      _id: `infoPage${path.replace(/\//g, "-")}`,
      _type: "infoPage",
      ...s(rest),
      slug: slug(path.slice(1)),
      // the hero is decorative on the page (alt=""); the CMS still asks for words
      hero: image({ ...hero, alt: p.h1 }, "siteImage"),
      // a section's kind is its type in the CMS (normalize.ts reads kind_<x> back)
      sections: (s(sections.map((x) => (x.kind === "ask" && x.cta === "enquire" ? { ...x, cta: { enquire: true } } : x))) as unknown as Record<string, unknown>[]).map(({ kind, ...x }) => ({ _type: `kind_${kind}`, ...x })),
    };
  });
  const articles = c.articles.map((a): Doc => ({ _id: `article-${a.slug}`, _type: "article", ...s(without(without(a, "slug"), "body")), body: a.body, slug: slug(a.slug) }));
  const jobs = c.jobs.map((j): Doc => ({ _id: `job-${j.id}`, _type: "job", ...s(without(without(j, "id"), "property")), slug: slug(j.id), ...(j.property && { property: ref(j.property) }) }));
  const { feature, ...home } = c.home;
  const homePage: Doc = {
    _id: "homePage",
    _type: "homePage",
    ...s(home),
    // each place's story points at its property, so it follows a renamed slug and the Studio can pick one
    feature: { heading: feature.heading, entries: feature.entries.map((e, k) => ({ ...s(e), _key: `k${k}`, slug: ref(e.slug) })) },
  };
  return [homePage, ...properties, ...team, ...offers, ...faqs, ...infoPages, ...articles, ...jobs];
}
