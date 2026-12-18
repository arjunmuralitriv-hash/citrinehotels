// The CMS layer: Sanity documents ⇄ data/content.ts Content (lib/cms/normalize.ts, lib/cms/seed.ts), and that pages
// read content through it, never from the data/ files, so what the team publishes is what the site shows.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { localContent, sitePagesOf, type Content } from "../data/content.ts";
import { clean, grouped, toContent, type RawContent } from "./cms/normalize.ts";
import { toDocuments, type Doc } from "./cms/seed.ts";
import { maxLength, textError, textWarning, type Mode } from "../sanity/rules.ts";
import { priceLabel } from "../data/offers.ts";
import { finderVenues } from "../data/events.ts";

const host = { projectId: "p", dataset: "d" };
const raw = (docs: Doc[]): RawContent => {
  const of = (t: string) => docs.filter((d) => d._type === t);
  return { home: of("homePage")[0], properties: of("property"), team: of("teamMember"), offers: of("offer"), faqs: of("faq"), infoPages: of("infoPage"), articles: of("article"), jobs: of("job") };
};
// a local test dataset keeps photos as paths (scripts/cms-seed.ts --local)
const asPath = (img: object, type: string) => ({ _type: type, ...img });
const plain = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

test("the first import loses nothing: data/ → Sanity documents → Content is data/ again", () => {
  const back = toContent(raw(toDocuments(localContent, asPath)), host);
  // the brand pages' heroes gain the alt text the CMS asks for (the page shows them as decoration)
  back.infoPages = back.infoPages.map((p) => ({ ...p, hero: { src: p.hero.src, ...(p.hero.position && { position: p.hero.position }) } }));
  const want: Content = { ...plain(localContent), reviews: Object.fromEntries(Object.entries(localContent.reviews).filter(([s]) => localContent.properties.some((p) => p.slug === s))) };
  // pages and venues come back in property order (nothing depends on their own order: they are found by slug)
  const bySlug = (v: unknown) => (Array.isArray(v) && v[0]?.slug && v[0]?.seo !== undefined) || (Array.isArray(v) && v[0]?.occasions) ? [...v].sort((a, b) => a.slug.localeCompare(b.slug)) : v;
  for (const k of Object.keys(want) as (keyof Content)[]) assert.deepEqual(bySlug(plain(back[k])), bySlug(want[k]), k);
});

test("every imported document has an id and type, and every object in an array a key", () => {
  const docs = toDocuments(localContent, asPath);
  assert.equal(new Set(docs.map((d) => d._id)).size, docs.length, "duplicate ids");
  const walk = (v: unknown, path: string): void => {
    if (Array.isArray(v)) v.forEach((x, i) => (typeof x === "object" && x !== null ? (assert.ok("_key" in x, `${path}[${i}] has no _key`), walk(x, `${path}[${i}]`)) : 0));
    else if (typeof v === "object" && v !== null) for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
  };
  for (const d of docs) walk(d, d._id);
});

test("Sanity's shapes become the site's: image ids, slugs, references, section kinds", () => {
  const slugs = new Map([["property-a", "a"]]);
  const v = clean(
    {
      _type: "x",
      slug: { _type: "slug", current: "s" },
      place: { _type: "reference", _ref: "drafts.property-a" },
      photo: { _type: "siteImage", alt: "A", asset: { _ref: "image-abc123-1600x900-jpg" }, hotspot: { x: 0.25, y: 0.5 } },
      pending: { _type: "siteImage", alt: "B", asset: { _ref: "image-upload-in-progress" } },
      sections: [{ _type: "kind_text", _key: "k", heading: "H" }],
    },
    host,
    slugs,
  );
  assert.deepEqual(v, {
    slug: "s",
    place: "a",
    photo: { src: "https://cdn.sanity.io/images/p/d/abc123-1600x900.jpg", width: 1600, height: 900, alt: "A" },
    sections: [{ kind: "text", heading: "H" }],
  });
});

test("properties stay grouped country, then region, whatever order numbers say", () => {
  const list = [
    { slug: "a", country: "India", region: "Kerala" },
    { slug: "b", country: "Spain", region: "Catalonia" },
    { slug: "c", country: "India", region: "Goa" },
    { slug: "d", country: "India", region: "Kerala" },
  ];
  assert.deepEqual(grouped(list).map((p) => p.slug), ["a", "d", "c", "b"]);
});

test("a property added in the CMS gets a page, a sitemap entry and a place in the lists", () => {
  const docs = toDocuments(localContent, asPath);
  const vanya = docs.find((d) => d._id === "property-vanya-nelliampathi")!;
  const added = { ...structuredClone(vanya), _id: "property-new-place", slug: { _type: "slug", current: "new-place" }, name: "New Place", country: "Sri Lanka", region: "Galle", order: 0 };
  const c = toContent(raw([...docs, added]), host);
  assert.ok(c.properties.some((p) => p.slug === "new-place"));
  assert.ok(c.stayPages.some((p) => p.slug === "new-place"));
  assert.ok(sitePagesOf(c).includes("/stays/new-place"));
  // a new country goes to the end, as a group of its own
  assert.equal(c.properties.at(-1)!.slug, "new-place");
});

// the CMS training (2026-12-19) adds Indimasi from Basics only, then as coming soon: neither step may break the site
test("a place with only its Basics is a card; with a coming soon page it gets that page", () => {
  const docs = toDocuments(localContent, asPath);
  const vanya = docs.find((d) => d._id === "property-vanya-nelliampathi")!;
  const basics = Object.fromEntries(["country", "region", "group", "image"].map((k) => [k, structuredClone(vanya[k])]));
  const card = { ...basics, _type: "property", _id: "property-indimasi", name: "Indimasi Healing Village", slug: { _type: "slug", current: "indimasi-healing-village" }, place: "Poovathoor", placeLine: "Poovathoor, Thiruvananthapuram", area: "Thiruvananthapuram", heroFact: "A healing village", fact: "A healing village near Thiruvananthapuram", order: 99 };
  let c = toContent(raw([...docs, card]), host);
  assert.ok(c.properties.some((p) => p.slug === "indimasi-healing-village"));
  assert.ok(!sitePagesOf(c).includes("/stays/indimasi-healing-village"));
  const soon = structuredClone(docs.find((d) => d._id === "property-anubhav-resort-munnar")!.comingSoon);
  c = toContent(raw([...docs, { ...card, comingSoon: soon }]), host);
  assert.ok(sitePagesOf(c).includes("/stays/indimasi-healing-village"));
});

test("a place switched to 'Weddings & events only' is a venue and nothing else", () => {
  const docs = toDocuments(localContent, asPath);
  const amritha = docs.find((d) => d._id === "property-amritha-heritage-thiruvananthapuram")!;
  const only = { ...structuredClone(amritha), _id: "property-hall", slug: { _type: "slug", current: "hall" }, name: "A Hall", venueOnly: true };
  const c = toContent(raw([...docs, only]), host);
  assert.ok(!c.properties.some((p) => p.slug === "hall"));
  assert.ok(!sitePagesOf(c).includes("/stays/hall"));
  const listed = finderVenues(c).find((f) => f.venue.slug === "hall");
  assert.equal(listed?.property.name, "A Hall");
  assert.equal(listed?.property.place, amritha.place);
});

// Pages and components read content from lib/cms (getSite, useSite), so a publish reaches them; a direct import of a
// collection from data/ would silently show the files instead of the CMS.
test("no page or component imports CMS content from data/ directly", () => {
  const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : /\.tsx?$/.test(f) ? [join(dir, f)] : []));
  const banned = /\b(homeCopy|waysToStay|features|footer|intro|properties|team|stayPages|findStay|findMember|eventVenues|offers|faqItems|galleries|reviews|propertyAmenities|amenitiesFor|reviewsFor|comingSoon|findComingSoon|storyPage|partnerPage|careersPage|jobs|sitePages|pageExists|localSite|localContent|findProperty)\b/;
  for (const f of [...files("app"), ...files("components"), "proxy.ts"]) {
    for (const m of readFileSync(f, "utf8").matchAll(/import\s+(?!type\b)\{([^}]*)\}\s+from\s+"@\/data\/[^"]+"/g)) {
      const names = m[1].split(",").filter((n) => !/^\s*type\s/.test(n)).join(",");
      assert.doesNotMatch(names, banned, `${f}: ${m[0]}`);
    }
  }
});

// proxy.ts answers 404 for an unknown top-level slug unless it is a route of its own; every such route must be listed.
test("proxy knows every top-level route of its own", async () => {
  const src = readFileSync("proxy.ts", "utf8");
  const own = JSON.parse(src.match(/export const ownRoutes = (\[[^\]]*\])/)![1]);
  const dirs = readdirSync("app/(site)").filter((d) => statSync(join("app/(site)", d)).isDirectory() && !d.startsWith("["));
  for (const d of [...dirs, "studio", "api"]) assert.ok(own.includes(d), `proxy.ts ownRoutes is missing "${d}"`);
});

// sanity/rules.ts runs in the Studio on every text field; today's content must already keep them, or the first import
// would arrive full of errors.
test("today's content keeps the Studio's content rules", () => {
  const modes: Record<string, Mode> = { offer: "offer", faq: "brand", infoPage: "brand", homePage: "brand" };
  const skip = new Set(["href", "youtubeId", "googlePlaceId", "mapQuery", "position", "positionMobile", "grade", "src", "_id", "_type", "_ref", "_key", "current"]);
  const problems: string[] = [];
  const walk = (v: unknown, mode: Mode, path: string, key = ""): void => {
    if (typeof v === "string") {
      if (skip.has(key)) return;
      const e = textError(v, mode) ?? textWarning(v, mode);
      if (e) problems.push(`${path}: ${e} (${v.slice(0, 160)})`);
      if (maxLength[key] && v.length > maxLength[key]) problems.push(`${path}: longer than ${maxLength[key]}`);
    } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, mode, `${path}[${i}]`, key));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, path.endsWith("homePage") && k === "feature" ? "default" : mode, `${path}.${k}`, k);
  };
  for (const d of toDocuments(localContent, asPath)) walk(d, modes[d._type] ?? "default", d._id);
  // the one state named on a brand page is an organisation's name (Our Story: "South Kerala Hoteliers Forum")
  assert.deepEqual(problems.filter((p) => !p.includes("Hoteliers Forum")), []);
});

test("the rules catch what the site never says", () => {
  assert.ok(textError("Managed by Citrine Hotels and Resorts", "default"));
  assert.equal(textError("Book now", "default"), undefined, "the enquiry button's label (2026-12-18)");
  assert.ok(textError("Check availability", "offer"));
  assert.ok(textError("Seven places to stay", "brand"));
  assert.ok(textWarning("Hotels across Kerala", "brand"));
  assert.equal(textWarning("Hotels across Kerala", "default"), undefined, "a property may name its state");
  assert.ok(textWarning("Rooms from ₹4,500 per night", "default"));
  assert.equal(textWarning("From ₹9,999", "offer"), undefined, "offers and packages may show a price");
});

test("an offer's price reads as the editor chose it", () => {
  assert.equal(priceLabel({ kind: "percent", value: 20 }), "20% off");
  assert.equal(priceLabel({ kind: "flat", value: 125000, currency: "₹", unit: "per couple" }), "₹1,25,000 per couple");
  assert.equal(priceLabel({ kind: "flat", value: 1200, currency: "€" }), "€1,200");
  assert.equal(priceLabel({ kind: "text", text: " Stay 3, pay 2 " }), "Stay 3, pay 2");
  assert.equal(priceLabel({ kind: "flat" }), undefined, "nothing shown without a figure");
  assert.equal(priceLabel(undefined), undefined);
});
