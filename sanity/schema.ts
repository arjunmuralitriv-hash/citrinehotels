/**
 * The CMS's document types, field for field the TypeScript types in data/ (the contract: lib/cms/normalize.ts maps them
 * back). One "Property" document carries everything about a place, in tabs: its card, its page (or a "coming soon" page),
 * its events venue, reviews, gallery and amenities. Publishing one gives a card in every list, a page, a sitemap entry and
 * structured data, with no code change. Field descriptions carry the site's content rules (docs/site-rules.md) for the editors.
 */
import { defineArrayMember, defineField, defineType, type FieldDefinition, type Rule } from "sanity";
import { maxLength, textError, textWarning, type Mode } from "./rules";
import { amenityKeys, amenityLabels } from "../data/amenities";
import { mapsCid } from "../lib/maps";
import { youtubeId } from "../lib/youtube";
import { occasions } from "../data/events";
import { galleryCategories } from "../data/gallery";
import { priceLabel, themes, type OfferPrice } from "../data/offers";
import { landscapes } from "../data/properties";
import { teamGroups } from "../data/team";
import { travelIcons, travelIconLabels } from "../lib/travel-icons";

type Extra = { description?: string; hidden?: boolean; group?: string; readOnly?: boolean; required?: boolean; title?: string; initialValue?: boolean };
// Plain field objects cast once (Sanity's per-type definitions don't compose through shared helpers); the Studio validates them at runtime.
const f = ({ required, ...e }: Extra = {}, def: object) => ({ ...def, ...e, ...(required && { validation: (r: Rule) => r.required() }) }) as FieldDefinition;
const str = (name: string, e?: Extra) => f(e, { name, type: "string" });
const txt = (name: string, e?: Extra) => f(e, { name, type: "text", rows: 3 });
const num = (name: string, e?: Extra) => f(e, { name, type: "number" });
const bool = (name: string, e?: Extra) => f(e, { name, type: "boolean" });
const img = (name: string, e?: Extra) => f(e, { name, type: "siteImage" });
const list = (values: readonly string[], labels?: Record<string, string>) => ({ list: values.map((v) => ({ value: v, title: labels?.[v] ?? v })) });
const pick = (name: string, values: readonly string[], e?: Extra, labels?: Record<string, string>) => f(e, { name, type: "string", options: list(values, labels) });
const picks = (name: string, values: readonly string[], e?: Extra, labels?: Record<string, string>) => f(e, { name, type: "array", of: [{ type: "string" }], options: list(values, labels) });
const strs = (name: string, { long, ...e }: Extra & { long?: boolean } = {}) => f(e, { name, type: "array", of: [{ type: long ? "text" : "string" }] });
const obj = (name: string, fields: FieldDefinition[], e?: Extra) => f(e, { name, type: "object", fields, options: { collapsible: true } });
const arr = (name: string, fields: FieldDefinition[], { preview, ...e }: Extra & { preview?: string } = {}) =>
  f(e, { name, type: "array", of: [defineArrayMember({ type: "object", fields, ...(preview && { preview: { select: { title: preview } } }) })] });
const slugField = (source: string) => defineField({ name: "slug", title: "Page address", type: "slug", options: { source, maxLength: 96 }, validation: (r) => r.required(), description: "The page address. Changing it after publishing breaks links to the old address." });
const order = defineField({ name: "order", title: "Position in lists", type: "number", description: "Lists run in this order (lowest first)." });

const amenities = amenityKeys as readonly string[];
const amenityTitles = amenityLabels as Record<string, string>;
const travel = Object.keys(travelIcons);
const travelTitles = travelIconLabels as Record<string, string>;
const rows = (name: string, e?: Extra) => arr(name, [str("label", { required: true }), str("value")], { preview: "label", ...e });
const labelValues = (name: string) => arr(name, [str("label", { required: true }), str("value", { required: true })], { preview: "label" });
const link = (name: string, e?: Extra) => obj(name, [str("label", { required: true }), str("href", { required: true, description: "A path on this site (/our-story) or a full address." })], e);
const seo = obj("seo", [str("title", { required: true, title: "Title in Google", description: "The browser tab and search result title (about 60 characters)." }), txt("description", { required: true, title: "Description in Google", description: "The search result line (about 155 characters). No prices." })], { required: true, title: "Google search listing" });
const faqs = arr("faqs", [str("q", { title: "Question", required: true }), txt("a", { title: "Answer", required: true })], { preview: "q", title: "Questions on the page", description: "Only known facts, never a guess." });
const iconSection = (name: string) =>
  obj(name, [str("heading", { required: true }), txt("intro"), img("image"), arr("items", [pick("icon", amenities, { required: true }, amenityTitles), str("title", { required: true }), str("detail")], { preview: "title" }), txt("note")]);
const listBand = (name: string) => obj(name, [str("heading", { required: true }), txt("intro"), img("image"), arr("items", [str("name", { required: true }), txt("concept", { required: true })], { preview: "name" }), txt("note")]);
const propertyRef = (name: string, e?: Extra) => f(e, { name, type: "reference", to: [{ type: "property" }] });

/**
 * The content rules (sanity/rules.ts) on every text field of a document, nested ones included: a role line or booking
 * language blocks publishing, a price warns (except on offers), brand-level text may not name a state or count places,
 * and names and headings have a length limit. Pick lists and addresses are left alone.
 */
type AnyField = FieldDefinition & { rulesMode?: Mode; fields?: AnyField[]; of?: AnyField[]; options?: { list?: unknown }; validation?: (r: Rule) => unknown };
const isText = (x: { type?: string; options?: { list?: unknown } }) => (x.type === "string" || x.type === "text") && !x.options?.list;
const skip = new Set(["href", "youtubeId", "googlePlaceId", "mapQuery", "position", "positionMobile", "grade"]);
function withRules(fields: AnyField[], outer: Mode): AnyField[] {
  return fields.map(({ rulesMode, ...field }) => {
    const fd = field as AnyField;
    const mode = rulesMode ?? outer;
    const texts = isText(fd) || (fd.type === "array" && !!fd.of?.length && fd.of.every(isText));
    if (texts && !skip.has(fd.name)) {
      const prev = fd.validation;
      const max = fd.type === "string" ? maxLength[fd.name] : undefined;
      const each = (check: (v: unknown, m: Mode) => string | undefined) => (v: unknown) => [v].flat().map((x) => check(x, mode)).find(Boolean) ?? true;
      return {
        ...fd,
        validation: (r: Rule) => [...(prev ? [prev(r)] : []), ...(max ? [r.max(max)] : []), r.custom(each(textError)), r.custom(each(textWarning)).warning()],
      } as AnyField;
    }
    const out = { ...fd } as AnyField;
    if (fd.fields) out.fields = withRules(fd.fields, mode);
    if (fd.of) out.of = fd.of.map((o) => (o.fields ? { ...o, fields: withRules(o.fields, mode) } : o)) as AnyField[];
    return out;
  }) as AnyField[];
}

/** A photograph with its words and framing: becomes SiteImage { src, width, height, alt, position … }. */
const siteImage = defineType({
  name: "siteImage",
  title: "Photo",
  type: "image",
  fields: [
    str("alt", { required: true, description: "What the photo shows, for people who can't see it." }),
    str("caption", { description: "Shown under full-width photos only." }),
    // set by the developer, never by editors (user, 2026-12-08): framing and the hero's legibility. No focal point or crop
    // either: the Studio offers none, and the site ignores any that reach the data
    str("position", { hidden: true }),
    str("positionMobile", { hidden: true }),
    num("navVeil", { hidden: true }),
    num("heroShade", { hidden: true }),
    str("grade", { hidden: true }),
  ],
});

const galleryPhoto = defineType({
  name: "galleryPhoto",
  title: "Gallery photo",
  type: "image",
  fields: [str("alt", { required: true, description: "What the photo shows, for people who can't see it." }), pick("category", galleryCategories, { required: true })],
});

/** data/stays.ts StayPage (without slug: the property's). */
const stayPage = [
  seo,
  str("h1", { title: "Page title", required: true }),
  txt("lede", { title: "Line under the title", description: "The line under the name in the hero." }),
  str("eyebrow", { required: true, title: "Place label (above the title)", description: "The local place only (e.g. 'Ambalavayal, Wayanad'); the page adds the region and country." }),
  strs("intro", { long: true, required: true, title: "Introduction (one box per paragraph)" }),
  img("hero", { required: true, title: "Top photo" }),
  img("introImage", { title: "Photo beside the introduction" }),
  obj("awards", [str("heading", { required: true }), str("label"), strs("paragraphs", { long: true })], { description: "Shown beside the intro. 'At a glance', when filled, sits under the awards." }),
  obj("glance", [str("heading", { required: true }), rows("rows")], { title: "At a glance" }),
  obj(
    "rooms",
    [
      str("heading", { required: true }),
      str("tagline"),
      txt("intro", { required: true }),
      img("image", { description: "Only where rooms have no names (one wide photo instead of photo rows)." }),
      arr("items", [str("name", { required: true }), str("tagline"), txt("text", { required: true }), img("image"), f({ description: "Size, sleeps, bed and the like, one row each (e.g. Size: 28 m²; Sleeps: 2 adults; Bed: King). Only confirmed facts." }, labelValues("facts")), picks("amenities", amenities, { description: "In-room amenities, only where confirmed." }, amenityTitles)], { preview: "name", description: "Add, remove and reorder rooms. No rates: prices are never shown on a stay page." }),
      txt("note"),
      obj("together", [str("heading", { required: true }), txt("text", { required: true }), labelValues("items")], { title: "Staying together" }),
      obj("common", [str("heading", { required: true }), picks("items", amenities, {}, amenityTitles), txt("note")], { title: "In every room" }),
    ],
    { required: true },
  ),
  obj("included", [
    str("heading", { required: true }),
    arr("items", [pick("icon", amenities, { required: true }, amenityTitles), str("title", { required: true }), str("detail", { required: true })], { preview: "title" }),
    obj("note", [str("title", { required: true }), str("detail", { required: true }), pick("icon", amenities, {}, amenityTitles)], { required: true }),
  ], { title: "Included in every stay" }),
  obj("amenities", [str("heading", { required: true }), img("image", { required: true })], { title: "At the resort" }),
  obj("activity", [str("heading", { required: true }), txt("text", { required: true }), img("image", { required: true })]),
  iconSection("waterPark"),
  listBand("dining"),
  listBand("programmes"),
  iconSection("recreation"),
  obj("events", [
    str("heading", { required: true }),
    txt("intro", { required: true }),
    img("image"),
    arr("halls", [str("name", { required: true }), num("capacity", { required: true, description: "Only a published capacity. Never work one out from a floor area." })], { preview: "name" }),
    strs("occasions"),
    txt("note", { required: true }),
    link("link", { required: true }),
  ]),
  obj("nearby", [str("heading", { required: true }), rows("rows"), txt("note"), link("guide")]),
  obj("gettingThere", [str("heading", { required: true }), rows("rows"), txt("note", { required: true }), str("address", { required: true }), str("mapQuery", { description: "The property's own Google Maps listing name, for the map and directions." })], { required: true }),
  obj(
    "beforeYouTravel",
    [
      str("heading", { required: true }),
      txt("intro", { required: true }),
      obj("route", [str("heading", { required: true }), txt("intro"), arr("stops", [pick("icon", travel, { required: true }, travelTitles), str("title", { required: true }), txt("text", { required: true }), str("chip", { required: true })], { preview: "title" }), bool("activityPhoto")]),
      obj("tips", [str("heading", { required: true }), arr("items", [pick("icon", travel, { required: true }, travelTitles), str("title", { required: true }), txt("text", { required: true })], { preview: "title" })], { required: true }),
    ],
    { required: true },
  ),
  obj("cancellation", [str("heading", { required: true }), strs("items", { long: true }), txt("note", { required: true })]),
  obj("plan", [str("heading", { required: true }), txt("text", { required: true })], { required: true, title: "Plan your stay" }),
  obj("alsoIn", [str("heading", { required: true }), arr("items", [propertyRef("slug", { required: true, title: "Property" }), txt("text", { required: true })])], { title: "Also in the region" }),
  faqs,
  obj(
    "schema",
    [
      txt("description", { required: true }),
      str("streetAddress"),
      str("locality"),
      str("region"),
      str("postalCode"),
      str("country", { description: "ISO code, e.g. IN, MV, MY, ES. Default IN." }),
      str("checkinTime", { description: "e.g. 14:00" }),
      num("numberOfRooms"),
      bool("petsAllowed", { initialValue: false }),
      strs("award"),
      strs("amenities"),
      bool("noParent", { description: "Leave Citrine out of this property's structured data (an associated property)." }),
    ],
    { required: true, title: "Search engine facts (rarely needed)", description: "Details Google reads behind the scenes. Facts only." },
  ),
];

/** A property listed only on the weddings and meetings pages needs no stay fields: they are hidden and stop being required. */
const venueOnly = ({ document }: { document?: Record<string, unknown> }) => !!document?.venueOnly;
const stayField = (def: FieldDefinition, required = false) =>
  ({ ...def, hidden: venueOnly, ...(required && { validation: (r: Rule) => r.custom((v, ctx) => venueOnly(ctx) || (v !== undefined && v !== "") || "Required") }) }) as FieldDefinition;

const property = defineType({
  name: "property",
  title: "Property",
  type: "document",
  groups: [
    { name: "card", title: "Basics", default: true },
    { name: "page", title: "Stay page" },
    { name: "soon", title: "Coming soon page" },
    { name: "venue", title: "Weddings & events" },
    { name: "reviews", title: "Videos & gallery" },
    { name: "advanced", title: "Advanced" },
  ],
  fields: [
    str("name", { required: true, group: "card" }),
    { ...slugField("name"), group: "card" },
    { ...order, group: "advanced", description: "Order within its region. The site keeps places grouped by country, then region, in the order each country and region first appears." },
    str("country", { required: true, group: "card" }),
    str("region", { required: true, group: "card", description: "A state or region, e.g. Kerala, Johor." }),
    bool("venueOnly", { group: "card", title: "Weddings & events only", initialValue: false, description: "Switch on to list this place only on the Weddings & events pages (fill the Weddings & events tab). It gets no stay page and does not appear in the stays lists, menus, homepage or footer." }),
    str("place", { required: true, group: "card", title: "Town", description: "Short town, for lists and the footer." }),
    stayField(str("short", { group: "card", title: "Short label on the homepage", description: "The hero's label, where it differs from the place." })),
    str("placeLine", { required: true, group: "card", title: "Location line", description: "Place line under the name." }),
    stayField(str("area", { group: "card" }), true),
    stayField(pick("group", landscapes, { group: "card", title: "Landscape" }), true),
    stayField(str("heroFact", { group: "card", title: "Homepage fact", description: "One fact for the homepage hero." }), true),
    stayField(str("fact", { group: "card", title: "Card line", description: "One line for the property card. No prices, no role line." }), true),
    stayField(str("locationNote", { group: "card" })),
    defineField({ name: "coordinates", title: "Map pin", type: "geopoint", group: "advanced", description: "Leave empty if the map pin is not certain." }),
    defineField({
      name: "googleMapsCid",
      type: "string",
      group: "advanced",
      title: "Google Maps link",
      description: "Gives the stay page its Google map and Get directions link. Search the property on google.com/maps, open its own listing, and paste the link from the browser's address bar (a short 'maps.app.goo.gl' share link won't work). Leave empty if unsure which listing is the property's.",
      validation: (r) => r.custom((v) => !v || !!mapsCid(v) || "Paste the long link from the address bar of the property's Google Maps page."),
    }),
    img("image", { group: "card", title: "Main photo", description: "Without one, the card shows a plain panel." }),
    str("role", { group: "advanced", title: "Internal note on Citrine's role", description: "Never shown on the site (no 'managed by' or 'associated' tags). Start with 'An associated' to keep Citrine out of this property's structured data." }),
    stayField(picks("amenities", amenities, { group: "card", title: "Amenities at the place", description: "Property-wide amenities, only where confirmed." }, amenityTitles)),
    stayField(defineField({ name: "page", title: "Stay page", type: "object", group: "page", fields: stayPage, options: { collapsible: true }, description: "Fill this in to give the property its page at /stays/<slug>. Without it there is no page (and nothing links to one)." })),
    obj(
      "comingSoon",
      [
        seo,
        str("eyebrow", { required: true, title: "Label above the title" }),
        txt("lede", { required: true, title: "Line under the title" }),
        obj("expect", [str("heading", { required: true }), arr("items", [str("title", { required: true }), txt("text", { required: true })], { preview: "title" })], { required: true, title: "What to expect" }),
        obj("notify", [str("heading", { required: true }), txt("text", { required: true }), str("cta", { required: true, title: "Button words" })], { required: true, title: "Ask to be told when it opens" }),
        obj("meanwhile", [str("heading", { required: true }), txt("text", { required: true }), defineField({ name: "slugs", title: "Other places", type: "array", of: [{ type: "reference", to: [{ type: "property" }] }] })], { required: true, title: "Other places to stay meanwhile" }),
      ],
      { group: "soon", description: "A 'coming soon' page at /stays/<slug>, for a place not open yet. Fill the Stay page tab and the full page replaces it." },
    ),
    obj(
      "venue",
      [
        picks("occasions", Object.keys(occasions), { required: true }, occasions),
        arr("spaces", [str("name", { required: true }), str("note"), str("size"), obj("capacity", [str("label", { required: true }), num("value", { required: true })], { description: "Only a capacity the property has confirmed. Never work one out from a floor area." })], { preview: "name" }),
        obj("largestConfirmed", [str("label", { required: true }), num("value", { required: true })], { description: "Drives the guest filter. Only a confirmed capacity; empty shows 'Ask us'." }),
        num("roomsOnSite"),
        strs("facts", { description: "Short confirmed lines; a card shows the first four. Never invent capacities, AV or services." }),
        obj("glance", [str("weddings"), str("meetings"), str("retreats")]),
        obj("blurb", [obj("weddings", [txt("text", { required: true }), str("cta", { required: true })]), obj("meetings", [txt("text", { required: true }), str("cta", { required: true })])]),
        img("image", { description: "An event photo for the card, where it beats the property's main photo." }),
        str("source", { required: true, description: "Where these facts come from (not shown)." }),
      ],
      { group: "venue", title: "Events venue", description: "Fill this in to list the property in the weddings and meetings venue finder." },
    ),
    obj(
      "reviews",
      [
        arr("videos", [f({ title: "YouTube link", description: "Paste the video's link from YouTube (from the address bar or the Share button)." }, { name: "youtubeId", type: "string", validation: (r: Rule) => r.required().custom((v?: string) => !v || !!youtubeId(v) || "Paste a YouTube video link, e.g. https://www.youtube.com/watch?v=…") }), str("title", { required: true }), pick("kind", ["Film", "Review"], { required: true }), str("guest"), str("durationLabel")], { preview: "title" }),
        str("googlePlaceId", { description: "Google reviews are fetched live with this. Never write or edit reviews here." }),
        arr("googleQuotes", [txt("text", { required: true }), str("author", { required: true }), num("rating"), str("when", { description: "As Google shows it, e.g. 2 months ago." })], {
          preview: "author",
          title: "Google reviews (copied)",
          description: "Up to three reviews copied word for word from this property's Google listing, with the reviewer's name. Shown only while the live Google reviews are unavailable. Never write, shorten or reword a review.",
        }),
      ],
      { group: "reviews" },
    ),
    defineField({ name: "gallery", type: "array", group: "reviews", of: [{ type: "galleryPhoto" }], description: "Without its own photos, the gallery uses the page's photos." }),
  ],
  orderings: [{ title: "Site order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "placeLine", media: "image" } },
});

const teamMember = defineType({
  name: "teamMember",
  title: "Team member",
  type: "document",
  fields: [
    str("name", { required: true }),
    slugField("name"),
    order,
    str("title", { title: "Job title", description: "Leave empty until the client gives one; never guessed." }),
    pick("group", teamGroups, { title: "Group on Our Team", description: "The heading the card sits under. Groups run in this order; within one, by Position in lists." }),
    txt("role", { title: "What they do", description: "What the role covers, in a sentence." }),
    strs("bio", { long: true, description: "Only facts already confirmed." }),
    img("photo", { description: "Without one, the card shows the initials." }),
  ],
  orderings: [{ title: "Site order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "title", media: "photo" } },
});

const offer = defineType({
  name: "offer",
  title: "Offer or package",
  type: "document",
  fields: [
    str("title", { required: true }),
    slugField("title"),
    order,
    pick("kind", ["offer", "package"], { required: true }),
    propertyRef("property", { description: "Leave empty for an offer at any of our places." }),
    txt("summary", { required: true }),
    strs("includes", { required: true }),
    defineField({
      name: "price",
      type: "object",
      description: "Optional. Offers and packages are the only place on the site a price may show. Enter it as the client confirmed it.",
      options: { collapsible: true },
      fields: [
        pick("kind", ["percent", "flat", "text"], { required: true, title: "Show it as" }, { percent: "A percentage off (20% off)", flat: "A rate (₹12,500 per night)", text: "My own words (Stay 3, pay 2)" }),
        f({ description: "The number only: 20 for 20% off, 12500 for ₹12,500." }, { name: "value", type: "number", hidden: ({ parent }: { parent?: OfferPrice }) => parent?.kind === "text" }),
        f({}, { name: "currency", type: "string", options: list(["₹", "€", "RM", "US$", "MVR"]), hidden: ({ parent }: { parent?: OfferPrice }) => parent?.kind !== "flat" }),
        f({ description: "Optional, after the figure: per night, per couple, for two nights." }, { name: "unit", type: "string", hidden: ({ parent }: { parent?: OfferPrice }) => parent?.kind === "text" }),
        f({ description: "e.g. From ₹9,999, or Stay 3, pay 2." }, { name: "text", type: "string", hidden: ({ parent }: { parent?: OfferPrice }) => parent?.kind !== "text" }),
        str("note", { description: "Optional small line under the price, e.g. Taxes extra." }),
      ],
      validation: (r) => r.custom((p?: OfferPrice) => (!p || priceLabel(p) ? true : p.kind === "text" ? "Write the price in your own words." : "Enter the number.")),
    }),
    txt("terms", { description: "When it runs and its conditions, in words. The price goes in Price." }),
    str("length"),
    picks("themes", themes),
    img("image"),
    bool("live", { initialValue: false, title: "Show on the website", description: "Only once the client has confirmed it. Off: a draft, never shown on the live site." }),
    bool("placeholder", { title: "Sample only", description: "A generic sample, until replaced." }),
    bool("holiday", { initialValue: false, title: "Holiday package", description: "Also show it on the Holidays page (it stays on Offers and Packages too)." }),
    obj("featured", [str("badge", { required: true }), img("featureImage")], { title: "Homepage popup", description: "Show in the homepage popup (taken in turn with any others)." }),
  ],
  orderings: [{ title: "Site order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "kind", media: "image" } },
});

const job = defineType({
  name: "job",
  title: "Job opening",
  type: "document",
  description: "An open position on /careers. It shows while Live is on and until the end of its deadline day, soonest deadline first. No pay: the site states no prices outside offers.",
  fields: [
    str("title", { required: true, description: "The role, e.g. Front Office Associate." }),
    slugField("title"),
    str("department", { required: true, description: "e.g. Front office, Kitchen, Sales, Events." }),
    pick("type", ["Full-time", "Part-time", "Internship", "Seasonal", "Contract"], { required: true }),
    propertyRef("property", { description: "The place the job is at. Leave empty for the central team, and fill in City." }),
    str("city", { description: "Where the job is, when no place is chosen, e.g. Thiruvananthapuram." }),
    str("country", { description: "When no place is chosen. Empty: India." }),
    txt("summary", { required: true, description: "Two or three sentences about the role." }),
    strs("responsibilities", { description: "What the person will do, one line each." }),
    strs("requirements", { description: "What we look for, one line each." }),
    defineField({ name: "posted", type: "date", validation: (r) => r.required(), description: "The day the opening is published." }),
    defineField({ name: "deadline", type: "date", validation: (r) => r.required(), description: "The last day to apply. The opening leaves the site after this day." }),
    f({ description: "Optional: the job's post on LinkedIn, shown as 'Apply on LinkedIn'." }, { name: "linkedin", type: "url", validation: (r: Rule) => r.uri({ scheme: ["https"] }) }),
    f({ description: "Optional: where applications go. Empty: the main inbox." }, { name: "applyEmail", type: "email" }),
    bool("live", { initialValue: false, title: "Show on the website", description: "Off: a draft, never shown on the site." }),
  ],
  orderings: [{ title: "Deadline", name: "deadline", by: [{ field: "deadline", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "deadline" }, prepare: ({ title, subtitle }) => ({ title, subtitle: subtitle ? `Apply by ${subtitle}` : undefined }) },
});

const faq = defineType({
  name: "faq",
  title: "Homepage question",
  type: "document",
  description: "The site adds 'Where are Citrine's hotels and resorts?' itself, from the properties.",
  fields: [str("q", { title: "Question", required: true }), txt("a", { title: "Answer", required: true }), order],
  orderings: [{ title: "Site order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "q" } },
});

const section = (kind: string, title: string, fields: FieldDefinition[]) => defineArrayMember({ name: `kind_${kind}`, title, type: "object", fields, preview: { select: { title: "heading" }, prepare: ({ title: t }) => ({ title: t, subtitle: title }) } });
const infoPage = defineType({
  name: "infoPage",
  title: "Page",
  type: "document",
  description: "A brand page at /<slug> (Our Story, Partner with us …), built from sections.",
  fields: [
    str("h1", { title: "Page title", required: true }),
    slugField("h1"),
    seo,
    str("eyebrow", { required: true, title: "Label above the title" }),
    txt("intro", { required: true }),
    img("hero", { required: true }),
    obj("heroCta", [str("label", { required: true }), str("href", { required: true })], { title: "Hero button", description: "Optional. An enquiry action, such as 'Book now' (it opens the enquiry; there is no booking engine)." }),
    bool("figures", { title: "Show the figures strip", description: "Show a strip of figures under the hero (places, countries, landscapes), counted from the properties." }),
    defineField({
      name: "sections",
      type: "array",
      of: [
        section("text", "Text", [str("heading", { required: true }), strs("paragraphs", { long: true })]),
        section("cards", "Cards", [str("heading", { required: true }), txt("intro"), pick("style", ["numbered", "panels"], { description: "Optional: numbered (a list of services) or panels (side by side, to compare options). Empty: plain cards." }, { numbered: "Numbered", panels: "Panels" }), arr("items", [str("title", { required: true }), txt("text", { required: true }), link("link")], { preview: "title" })]),
        section("steps", "Steps", [str("heading", { required: true }), arr("items", [str("title", { required: true }), txt("text", { required: true })], { preview: "title" })]),
        section("places", "Our places (from the properties)", [str("heading", { required: true }), txt("intro", { required: true })]),
        section("team", "Leadership (the directors, from the team)", [str("heading", { required: true }), txt("intro"), link("link")]),
        section("jobs", "Open positions (from the job openings)", [str("heading", { required: true }), txt("intro"), txt("empty", { required: true, description: "Shown when no position is open." })]),
        section("ask", "Closing card", [str("heading", { required: true }), txt("text", { required: true }), obj("cta", [bool("enquire", { description: "Open the enquiry form (then label and link are not needed)." }), str("label"), str("href")], { required: true })]),
      ],
    }),
  ],
  preview: { select: { title: "h1", subtitle: "slug.current", media: "hero" } },
});

const article = defineType({
  name: "article",
  title: "Journal article",
  type: "document",
  fields: [
    str("title", { required: true }),
    slugField("title"),
    defineField({ name: "date", type: "date", validation: (r) => r.required() }),
    txt("excerpt", { required: true, description: "One or two sentences for lists, search results and share cards." }),
    img("cover"),
    defineField({ name: "body", type: "array", of: [{ type: "block" }, { type: "siteImage" }], validation: (r) => r.required() }),
    obj("seo", [str("title"), txt("description")], { description: "Optional: the title and excerpt are used otherwise." }),
  ],
  orderings: [{ title: "Newest first", name: "date", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "cover" } },
});

// brand-level documents name no state and count no places; offers alone may carry a price
const modes: Record<string, Mode> = { offer: "offer", faq: "brand", infoPage: "brand", homePage: "brand" };
const linkList = (name: string) => arr(name, [str("label", { required: true }), str("href", { required: true, description: "A path on this site. Shown only once that page exists." })], { preview: "label" });
/** Every text on the homepage (data/home.ts homeCopy). One document: the Studio opens it directly (sanity.config.ts). */
const homePage = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  description: "The words on the homepage. The layout, the order of sections and the colours stay as designed; places, offers and questions come from their own documents.",
  fields: [
    seo,
    obj("hero", [str("h1", { title: "Title for search engines (not shown)", required: true }), str("headline", { required: true, description: "The large line over the photos; each sentence starts a new line." })], { required: true }),
    obj("intro", [str("heading", { required: true }), strs("paragraphs", { long: true, required: true }), link("link", { required: true })], { required: true, title: "About us" }),
    obj("places", [str("heading", { required: true }), str("explore", { required: true, title: "Card link label" }), str("enquire", { required: true, title: "Card button label" }), obj("ask", [str("title", { required: true }), str("cta", { required: true, title: "Button label" })], { required: true, title: "Closing card" })], { required: true, title: "Choose your landscape" }),
    obj("ways", [str("heading", { required: true }), arr("items", [str("title", { required: true }), txt("text", { required: true }), str("cta", { required: true, title: "Link label" }), str("href", { required: true }), img("image", { required: true })], { preview: "title", required: true })], { required: true, title: "Ways to stay" }),
    obj("offers", [str("heading", { required: true }), str("all", { required: true, title: "Link to all offers" })], { required: true, title: "Offers and packages", description: "Shown only while an offer or package is live." }),
    {
      ...obj(
        "feature",
        [
          str("heading", { required: true, description: "For screen readers; not shown." }),
          arr("entries", [propertyRef("slug", { required: true, title: "Property" }), str("heading", { required: true }), str("title", { required: true }), strs("paragraphs", { long: true, required: true }), strs("thingsToDo"), str("cta", { required: true, title: "Button label" }), img("image", { required: true }), strs("verify", { hidden: true }), str("verifyThings", { hidden: true })], { preview: "title", required: true, description: "One story per place, shown in turn. Facts about the place only." }),
        ],
        { required: true, title: "One place, up close" },
      ),
      // each story is about one place, so it may name its region
      rulesMode: "default",
    } as unknown as FieldDefinition,
    obj("proof", [str("heading", { required: true })], { required: true, title: "Why guests come back", description: "The guest quotes are not edited here: reviews are shown exactly as guests wrote them." }),
    obj("plan", [str("heading", { required: true }), str("title", { required: true }), txt("text", { required: true })], { required: true, title: "Plan your stay" }),
    obj("questions", [str("heading", { required: true })], { required: true, description: "The questions are 'Homepage question' documents." }),
    obj("journal", [str("heading", { required: true })], { required: true }),
    obj("footer", [str("statement", { required: true }), obj("titles", [str("events", { required: true }), str("offers", { required: true }), str("company", { required: true })], { required: true, title: "Column headings" }), linkList("events"), linkList("offers"), linkList("company")], { required: true }),
  ],
  preview: { prepare: () => ({ title: "Homepage" }) },
});

export const schemaTypes = [siteImage, galleryPhoto, property, teamMember, offer, faq, infoPage, article, job, homePage].map((t) => ({ ...t, fields: withRules(t.fields as AnyField[], modes[t.name] ?? "default") }));
