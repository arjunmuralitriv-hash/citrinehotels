import type { Metadata } from "next";
import { vAttr } from "@/data/verify";
import Image from "@/components/Img";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Reviews } from "@/components/reviews/Reviews";
import { AmenitiesPanel, RoomAmenities, AmenityIcon } from "@/components/Amenities";
import { Gallery } from "@/components/gallery/Gallery";
import { galleryFor } from "@/data/gallery";
import type { Property } from "@/data/properties";
import type { ServerSite } from "@/lib/cms";
import { getContent, getSite, getPageDates } from "@/lib/cms";
import { ComingSoonPage } from "@/components/stay/ComingSoonPage";
import { type IconSection, type ListBand as ListBandData, type Row, type StayPage, type WidePhoto } from "@/data/stays";
import { amenityLabels } from "@/data/amenities";
import { contact, mailHref, telHref } from "@/config/contact";
import { siteUrl } from "@/config/site";
import { absUrl, faqPage, graph, orgId } from "@/lib/schema";
import { MailIcon, PhoneIcon } from "@/components/icons";
import { PageLink } from "@/components/PageLink";
import { BeforeYouTravel } from "@/components/stay/BeforeYouTravel";
import { StayMap } from "@/components/stay/StayMap";
import { mapsCid } from "@/lib/maps";

/** A property gets a page once the CMS (or data/stays.ts) has its page, or its "coming soon" page: those are prerendered,
 * a property added later renders on its first visit, and every other slug is a 404 (proxy.ts). (dynamicParams = false is
 * not allowed with cacheComponents.) */
export const generateStaticParams = async () => {
  const c = await getContent();
  return [...c.stayPages, ...c.comingSoon].map((s) => ({ slug: s.slug }));
};

/** The stay page for a slug, or its "coming soon" page, with its property. */
async function pageFor(slug: string) {
  const c = await getContent();
  const property = c.properties.find((p) => p.slug === slug);
  return { property, stay: c.stayPages.find((s) => s.slug === slug), soon: c.comingSoon.find((s) => s.slug === slug) };
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stay: page, soon, property } = await pageFor((await params).slug);
  const stay = page ?? soon;
  const hero = page?.hero ?? property?.image;
  if (!stay) return {};
  const path = `/stays/${stay.slug}`;
  return {
    title: { absolute: stay.seo.title },
    description: stay.seo.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Citrine Hotels and Resorts",
      title: stay.seo.title,
      description: stay.seo.description,
      url: path,
      ...(hero && { images: [{ url: hero.src, width: hero.width, height: hero.height, alt: hero.alt }] }),
    },
  };
}

const Arrow = () => <span aria-hidden="true">→</span>;

function Table({ rows, caption }: { rows: Row[]; caption: string }) {
  return (
    <table className="w-full border-collapse text-body">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-b border-line-subtle">
            <th scope="row" className="py-3 pr-6 text-left font-normal text-fg-primary">
              {r.label}
            </th>
            {/* values wrap (balanced) rather than push the table wider than a phone: a long value must never clip the section */}
            {r.value && <td className="py-3 text-right font-ui text-ui text-balance text-fg-secondary tabular-nums">{r.value}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** An icon grid section (water park, things to do) in the "Included in every stay" style; any item may carry a register tag. */
/** A section's one photo, full width above it (Lotus: the hall, the sea sports), with an optional caption. */
/** What a room is called in its own name ("Deluxe Beach Bungalow" → "bungalow"), for "Enquire about this …"; else "room". */
const roomKind = (name: string) => (name.match(/\b(suite|bungalow|villa)s?\b/gi)?.at(-1)?.replace(/s$/i, "") ?? "room").toLowerCase();

/** A full-width photo's frame: 21:9 when the photo is large enough to fill it, its own shape when it is already wider than
 *  that, else 3:2; and never wider than its own pixels, so a small photo is not stretched soft. */
const wideFrame = (i: { width: number; height: number }): React.CSSProperties => ({
  aspectRatio: i.width / i.height >= 21 / 9 ? `${i.width} / ${i.height}` : i.width >= 1600 ? "21 / 9" : "3 / 2",
  maxWidth: i.width < 1200 ? `${i.width}px` : undefined,
});

function WideFigure({ image }: { image: WidePhoto }) {
  return (
    <figure className="grid gap-3 lg:col-span-12">
      <div className="relative w-full overflow-hidden rounded-card" style={wideFrame(image)}>
        <Image src={image.src} alt={image.alt} fill quality={85} sizes="(min-width: 1280px) 1390px, 100vw" className="object-cover" style={{ objectPosition: image.position }} />
      </div>
      {image.caption && <figcaption className="text-body-sm text-fg-muted">{image.caption}</figcaption>}
    </figure>
  );
}

/** Named items with one line each, as a quiet two-column list on a grey band: dining outlets, or a retreat's programmes. */
function ListBand({ id, data }: { id: string; data: ListBandData }) {
  return (
    <section className="section bg-surface-subtle" aria-labelledby={id}>
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
        {data.image && <WideFigure image={data.image} />}
        <div className="grid content-start gap-4 lg:col-span-4">
          <h2 id={id} className="font-heading text-h2 text-fg-primary">
            {data.heading}
          </h2>
          {data.intro && <p className="text-body-lg text-fg-secondary">{data.intro}</p>}
          {data.note && <p className="text-body-sm text-fg-muted">{data.note}</p>}
        </div>
        <ul className="dining-list lg:col-span-8">
          {data.items.map((d) => (
            <li key={d.name}>
              <h3>{d.name}</h3>
              <p>{d.concept}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function IconGrid({ id, data, slug }: { id: string; data: IconSection; slug: string }) {
  return (
    <section className="section border-t border-line-subtle" aria-labelledby={id}>
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
        {data.image && <WideFigure image={data.image} />}
        <div className="grid content-start gap-4 lg:col-span-4">
          <h2 id={id} className="font-heading text-h2 text-fg-primary">
            {data.heading}
          </h2>
          {data.intro && <p className="text-body-lg text-fg-secondary">{data.intro}</p>}
          {data.note && <p className="text-body-sm text-fg-muted">{data.note}</p>}
        </div>
        <ul className="included-grid lg:col-span-8" data-no-overlap>
          {data.items.map((x) => (
            <li key={x.title} className="included-item" {...vAttr(`${slug}:item:${x.title}`)}>
              <span className="included-ring">
                <AmenityIcon k={x.icon} />
              </span>
              <span>
                <strong>{x.title}</strong>
                {x.detail && <small>{x.detail}</small>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Region page path from the property's data (country, then region); breadcrumbs link it only once the page exists. */
const regionCrumb = (p: Property) => [p.region, `/stays/${p.country.toLowerCase()}/${p.region.toLowerCase()}`];

function schema(stay: StayPage, property: Property, { pageExists }: ServerSite, dateModified?: string) {
  const { name, coordinates } = property;
  const url = `${siteUrl}/stays/${stay.slug}`;
  const s = stay.schema;
  return graph(
    {
      // a hotel or heritage bungalow in town is a Hotel to search engines; the rest are resorts
      "@type": /\b(hotel|bungalow)\b/i.test(s.description) ? "Hotel" : "Resort",
      "@id": `${url}#resort`,
      name,
      url,
      description: s.description,
      image: absUrl(stay.hero.src),
      // fields the sources leave blank (the Maldives islands have no street) are left out, not sent empty
      address: Object.fromEntries(Object.entries({ "@type": "PostalAddress", streetAddress: s.streetAddress, addressLocality: s.locality, addressRegion: s.region, postalCode: s.postalCode, addressCountry: s.country ?? "IN" }).filter(([, v]) => v)),
      ...(coordinates && { geo: { "@type": "GeoCoordinates", latitude: coordinates.lat, longitude: coordinates.lng } }),
      telephone: "+91-73567-77860",
      email: contact.email,
      checkinTime: s.checkinTime,
      numberOfRooms: s.numberOfRooms,
      petsAllowed: s.petsAllowed,
      award: s.award,
      amenityFeature: s.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
      containsPlace: stay.rooms.items.map((r) => ({ "@type": "HotelRoom", name: r.name })),
      // an associated property is not part of Citrine's organisation (copy/pages/stays-lotus-desaru-beach-resort.md)
      ...(!property.role?.startsWith("An associated") && !s.noParent && { parentOrganization: { "@id": orgId } }),
    },
    // the page itself, with the date its content was last published (a freshness signal for search and answer engines)
    { "@type": "WebPage", "@id": `${url}#page`, url, name: stay.seo.title, inLanguage: "en", about: { "@id": `${url}#resort` }, ...(dateModified && { dateModified }) },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        // levels without a page yet are left out, so every item is a URL that answers
        ...[["Home", "/"], ["Stays", "/stays"], regionCrumb(property)].filter(([, href]) => pageExists(href)).map(([n, href]) => ({ name: n, item: `${siteUrl}${href}` })),
        { name, item: url },
      ].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
    },
    faqPage(stay.faqs),
  );
}

// Every stay page is prerendered per slug (generateStaticParams) and all of it depends on the slug, so a <Suspense>
// fallback would only flash an empty page on navigation and move notFound() into a stream (a soft 404 for unknown URLs).
// The route opts out of instant-navigation validation instead; it is still prerendered (Next.js docs: route-segment-config/instant).
export const instant = false;

export default async function StayRoute({ params }: Props) {
  const { stay, soon, property } = await pageFor((await params).slug);
  if (!property || !(stay || soon)) notFound();
  if (!stay) return <ComingSoonPage page={soon!} />;
  const site = await getSite();
  const { findProperty, pagePath } = site;
  // WhatsApp is shown as Call only until the client confirms the number takes WhatsApp (copy note); this is the sheet's number.
  const desk = contact.mobiles[0];
  // the property's own listing where we have it; otherwise its coordinates
  const cid = mapsCid(property.googleMapsCid);
  const directions = cid
    ? `https://www.google.com/maps?cid=${cid}`
    : stay.gettingThere.mapQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stay.gettingThere.mapQuery)}`
    : property.coordinates && `https://www.google.com/maps/search/?api=1&query=${property.coordinates.lat},${property.coordinates.lng}`;

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {/* Full-bleed photo under the glass header, as on the homepage */}
        <section id="hero" className="hero stay-hero on-photo" aria-labelledby="stay-title">
          <Image src={stay.hero.src} alt="" aria-hidden fill sizes="100vw" quality={85} className="hero-backdrop" />
          <div className="hero-media">
            <div className="hero-slide">
              <Image src={stay.hero.src} alt={stay.hero.alt} fill sizes="100vw" quality={85} preload fetchPriority="high" style={{ "--pos": stay.hero.position, "--pos-m": stay.hero.positionMobile } as React.CSSProperties} />
            </div>
          </div>
          <div className="hero-scrim" />
          <div className="hero-copy">
            <p className="eyebrow" {...vAttr(`${stay.slug}:eyebrow`)}>
              {[stay.eyebrow, [...new Set([property.region, property.country])].filter((x) => x !== stay.eyebrow).join(", ")].join(" · ")}
            </p>
            <h1 id="stay-title" className="hero-title max-w-[14em]" {...vAttr(`${stay.slug}:h1`)}>
              {stay.h1}
            </h1>
            {stay.lede && (
              <p className="hero-lede" {...vAttr(`${stay.slug}:lede`)}>
                {stay.lede}
              </p>
            )}
            <div className="flex flex-wrap justify-center gap-3">
              <EnquireLink property={stay.slug} plan className="btn btn-primary">
                Book now
              </EnquireLink>
              <a className="btn btn-secondary" href={telHref(desk)}>
                Call {desk.label}
              </a>
            </div>
          </div>
        </section>

        {/* the breadcrumb, and a way down to the reviews (review meeting, 2026-12-18: testimonials reachable from every place) */}
        <div className="wrap flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 font-ui text-label text-fg-muted">
            {[
              ["Home", "/"],
              ["Stays", "/stays"],
              regionCrumb(property),
            ].map(([label, href]) => (
              <li key={href} className="flex gap-2">
                <PageLink className="-my-3.5 py-3.5 underline-offset-4 hover:underline" href={href} fallback={label}>
                  {label}
                </PageLink>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li aria-current="page" className="text-fg-primary">
              {property.name}
            </li>
          </ol>
        </nav>
        {site.reviewed.includes(stay.slug) && (
          <a className="text-link font-ui text-label" href="#reviews">
            Reviews and testimonials <span aria-hidden="true">↓</span>
          </a>
        )}
        </div>

        {/* Intro and awards */}
        <section className="section" aria-labelledby={stay.awards ? "awards-title" : "glance-title"}>
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="grid content-start gap-5 text-body-lg text-fg-secondary lg:col-span-6" {...vAttr(`${stay.slug}:intro`)}>
              {stay.intro.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            {(stay.awards || stay.glance) && (
              <div className="grid content-start gap-12 lg:col-span-5 lg:col-start-8">
                {stay.awards && (
                  <div className="grid content-start gap-4">
                    <h2 id="awards-title" className="font-heading text-h3 text-fg-primary">
                      {stay.awards.heading}
                    </h2>
                    {stay.awards.label && <p className="eyebrow text-fg-muted">{stay.awards.label}</p>}
                    <div className="grid gap-4 text-body text-fg-secondary" {...vAttr(`${stay.slug}:awards`)}>
                      {stay.awards.paragraphs.map((t) => (
                        <p key={t}>{t}</p>
                      ))}
                    </div>
                  </div>
                )}
                {stay.glance && (
                  <div className="grid content-start gap-4" {...vAttr(`${stay.slug}:glance`)}>
                    <h2 id="glance-title" className="font-heading text-h3 text-fg-primary">
                      {stay.glance.heading}
                    </h2>
                    <Table rows={stay.glance.rows} caption={stay.glance.heading} />
                  </div>
                )}
              </div>
            )}
            {stay.introImage && (
              <div {...vAttr(`${stay.slug}:introImage`)} className="relative w-full overflow-hidden rounded-card lg:col-span-12" style={wideFrame(stay.introImage)}>
                <Image src={stay.introImage.src} alt={stay.introImage.alt} fill quality={85} sizes="(min-width: 1280px) 1390px, 100vw" className="object-cover" style={{ objectPosition: stay.introImage.position }} />
              </div>
            )}
          </div>
        </section>

        {/* A retreat leads with its programmes, before the rooms */}
        {stay.programmes && <ListBand id="programmes-title" data={stay.programmes} />}

        {/* Rooms: editorial rows, one room each, alternating sides (the strongest photographs lead in the data) */}
        <section className="section" aria-labelledby="rooms-title">
          <div className="wrap">
            <div className="rooms-head" {...vAttr(`${stay.slug}:rooms`)}>
              {/* the tagline is the small label above, "Rooms" the large heading (user, 2026-12-02) */}
              {stay.rooms.tagline && <p className="eyebrow text-fg-muted">{stay.rooms.tagline}</p>}
              <h2 id="rooms-title" className="font-heading text-h2 text-fg-primary">
                {stay.rooms.heading}
              </h2>
              <p className="text-body-lg text-fg-secondary">{stay.rooms.intro}</p>
            </div>
            {stay.rooms.image && (
              <div className="rooms-figure mt-10">
                <WideFigure image={stay.rooms.image} />
              </div>
            )}
            {stay.rooms.common && (
              <div className="room-common" {...vAttr(`${stay.slug}:roomsCommon`)}>
                <h3 className="eyebrow text-fg-muted">{stay.rooms.common.heading}</h3>
                <ul className="room-amenities room-amenities-wide" aria-label={stay.rooms.common.heading}>
                  {stay.rooms.common.items.map((k) => (
                    <li key={k}>
                      <AmenityIcon k={k} className="size-[18px] flex-none" />
                      {amenityLabels[k]}
                    </li>
                  ))}
                </ul>
                {stay.rooms.common.note && <p className="text-body-sm text-fg-muted">{stay.rooms.common.note}</p>}
              </div>
            )}
            {/* without a photo for every room, the rooms are text cards: no empty frames; a place whose rooms are not named
                (Torres de Selma) has no list, only the intro and "In every room" */}
            {stay.rooms.items.length === 0 ? null : !stay.rooms.items.every((r) => r.image) ? (
              <ol className="room-cards">
                {stay.rooms.items.map((r, i) => (
                  <li key={r.name} className="room-card">
                    {/* photos arrive one suite at a time: a card shows its photo as soon as it has one */}
                    {r.image && (
                      <div className="room-card-photo relative overflow-hidden rounded-card">
                        <Image src={r.image.src} alt={r.image.alt} fill quality={85} sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" style={{ objectPosition: r.image.position }} />
                      </div>
                    )}
                    {stay.rooms.items.length > 1 && ( // a lone room needs no "01 / 01"
                      <p className="room-index" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")} / {String(stay.rooms.items.length).padStart(2, "0")}
                      </p>
                    )}
                    <h3 className="room-name">{r.name}</h3>
                    <p className="text-body text-fg-secondary" {...vAttr(`${stay.slug}:room:${r.name}`)}>
                      {r.text}
                    </p>
                    <RoomAmenities items={r.amenities} room={r.name} />
                    {r.facts && r.facts.length > 0 && (
                      <dl className="room-facts">
                        {r.facts.map((f) => (
                          <div key={f.label}>
                            <dt>{f.label}</dt>
                            <dd>{f.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <EnquireLink property={stay.slug} room={r.name} className="text-link justify-self-start">
                      Enquire about this {roomKind(r.name)}<span className="sr-only">: {r.name}</span> <Arrow />
                    </EnquireLink>
                  </li>
                ))}
              </ol>
            ) : (
            <ol className="room-rows">
              {stay.rooms.items.map((r, i) => (
                <li key={r.name} className="room-row">
                  {/* a photo smaller than the column is shown no wider than its own pixels, so it never looks soft */}
                  <div {...vAttr(`${stay.slug}:roomPhoto:${r.name}`)} className="room-photo relative overflow-hidden rounded-card" style={{ aspectRatio: r.image!.height > r.image!.width ? "4 / 5" : "4 / 3", maxWidth: r.image!.width < 1000 ? `${r.image!.width}px` : undefined }}>
                    <Image src={r.image!.src} alt={r.image!.alt} fill quality={85} sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" style={{ objectPosition: r.image!.position }} />
                  </div>
                  <div className="room-text">
                    {stay.rooms.items.length > 1 && ( // a lone room needs no "01 / 01"
                      <p className="room-index" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")} / {String(stay.rooms.items.length).padStart(2, "0")}
                      </p>
                    )}
                    <h3 className="room-name">{r.name}</h3>
                    {r.tagline && <p className="room-tagline">{r.tagline}</p>}
                    <p className="text-body-lg text-fg-secondary" {...vAttr(`${stay.slug}:room:${r.name}`)}>
                      {r.text}
                    </p>
                    {r.amenities && r.amenities.length > 0 && <p className="eyebrow text-fg-muted">Amenities</p>}
                    <RoomAmenities items={r.amenities} room={r.name} verify={(k) => vAttr(`${stay.slug}:amenity:${r.name}:${k}`)["data-verify"] ?? vAttr(`${stay.slug}:amenity:${k}`)["data-verify"]} />
                    {r.facts && r.facts.length > 0 && (
                      <dl className="room-facts">
                        {r.facts.map((f) => (
                          <div key={f.label}>
                            <dt>{f.label}</dt>
                            <dd>{f.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <EnquireLink property={stay.slug} room={r.name} className="text-link justify-self-start">
                      Enquire about {r.name} <Arrow />
                    </EnquireLink>
                  </div>
                </li>
              ))}
            </ol>
            )}
            {stay.rooms.note && <p className="rooms-note">{stay.rooms.note}</p>}
            {stay.rooms.together && (
              <div className="rooms-together">
                <div className="grid content-start gap-3">
                  <h3 className="font-heading text-h3 text-fg-primary">{stay.rooms.together.heading}</h3>
                  <p className="text-body text-fg-secondary">{stay.rooms.together.text}</p>
                </div>
                <dl className="together-list">
                  {stay.rooms.together.items.map((x) => (
                    <div key={x.label}>
                      <dt>{x.label}</dt>
                      <dd>{x.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {/* a way to act for the guest who decides at the rooms, without scrolling to the form */}
            <div className="rooms-plan">
              <p className="text-body-lg text-fg-primary">Seen a room you like?</p>
              <EnquireLink property={stay.slug} plan className="btn btn-secondary">
                Book now
              </EnquireLink>
            </div>
          </div>
        </section>

        {/* What's included: icons, with what is not included set apart in the last cell; the property's photo beside it where it has one */}
        {stay.included && (
        <section className="section" aria-labelledby="included-title">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className={`grid content-start gap-10 ${stay.amenities ? "lg:col-span-7" : "lg:col-span-12"}`}>
              <div className="grid gap-4">
                <h2 id="included-title" className="font-heading text-h2 text-fg-primary">
                  {stay.included.heading}
                </h2>
                <ul className="included-grid" data-no-overlap>
                  {stay.included.items.map((x) => (
                    <li key={x.title} className="included-item">
                      <span className="included-ring">
                        <AmenityIcon k={x.icon} />
                      </span>
                      <span>
                        <strong>{x.title}</strong>
                        <small>{x.detail}</small>
                      </span>
                    </li>
                  ))}
                  {/* what costs extra fills the last cell, set apart */}
                  <li className="included-item included-extra">
                    <span className="included-ring">
                      <AmenityIcon k={stay.included.note.icon ?? "restaurant"} />
                    </span>
                    <span>
                      <strong>{stay.included.note.title}</strong>
                      <small>{stay.included.note.detail}</small>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            {stay.amenities && (
              <div className="relative overflow-hidden rounded-card lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8 lg:self-start" style={{ aspectRatio: `${stay.amenities.image.width} / ${stay.amenities.image.height}` }}>
                <Image src={stay.amenities.image.src} alt={stay.amenities.image.alt} fill quality={85} sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" style={{ objectPosition: stay.amenities.image.position }} />
              </div>
            )}
          </div>
        </section>
        )}

        {stay.waterPark && <IconGrid id="waterpark-title" data={stay.waterPark} slug={stay.slug} />}

        {stay.dining && <ListBand id="dining-title" data={stay.dining} />}

        {stay.recreation && <IconGrid id="recreation-title" data={stay.recreation} slug={stay.slug} />}

        <AmenitiesPanel items={site.amenities[stay.slug] ?? []} />

        {/* Jeep safari (no price) */}
        {stay.activity && (
        <section className="section pt-0 lg:pt-0" aria-labelledby="safari-title">
          <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div {...vAttr(`${stay.slug}:activityImage`)} className="relative overflow-hidden rounded-card lg:col-span-7" style={{ aspectRatio: `${stay.activity.image.width} / ${stay.activity.image.height}` }}>
              <Image src={stay.activity.image.src} alt={stay.activity.image.alt} fill quality={85} sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
            </div>
            <div className="grid gap-4 lg:col-span-4 lg:col-start-9">
              <h2 id="safari-title" className="font-heading text-h2 text-fg-primary">
                {stay.activity.heading}
              </h2>
              <p className="text-body text-fg-secondary">{stay.activity.text}</p>
            </div>
          </div>
        </section>
        )}

        {/* Meetings and events: the halls largest first, with their published capacities */}
        {stay.events && (
          <section className="section border-t border-line-subtle" aria-labelledby="events-title">
            <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
              {/* with halls, the photo runs full width above them (Lotus); without, it sits beside the text (Torres de Selma) */}
              {stay.events.image && stay.events.halls && <WideFigure image={stay.events.image} />}
              <div className="grid content-start gap-5 lg:col-span-5">
                <h2 id="events-title" className="font-heading text-h2 text-fg-primary">
                  {stay.events.heading}
                </h2>
                <p className="text-body-lg text-fg-secondary" {...vAttr(`${stay.slug}:events`)}>
                  {stay.events.intro}
                </p>
                <ul className="venue-facts" aria-label="Occasions">
                  {stay.events.occasions.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
                <div className="venue-links">
                  <PageLink className="text-link" href={stay.events.link.href}>
                    {stay.events.link.label} <Arrow />
                  </PageLink>
                  <EnquireLink property={stay.slug} className="text-link">
                    Enquire about an event <Arrow />
                  </EnquireLink>
                </div>
                {!stay.events.halls && stay.events.image && <p className="text-body-sm text-fg-muted">{stay.events.note}</p>}
              </div>
              {stay.events.halls ? (
                <div className="grid content-start gap-4 lg:col-span-6 lg:col-start-7" {...vAttr(`${stay.slug}:halls`)}>
                  <p className="eyebrow text-fg-muted">Halls · guests, largest first</p>
                  <Table rows={[...stay.events.halls].sort((a, b) => b.capacity - a.capacity).map((h) => ({ label: h.name, value: `Up to ${h.capacity.toLocaleString("en-GB")}` }))} caption="Halls and their published capacities" />
                  <p className="text-body-sm text-fg-muted">{stay.events.note}</p>
                </div>
              ) : stay.events.image ? (
                <figure className="grid content-start gap-3 lg:col-span-6 lg:col-start-7 lg:sticky lg:top-28 lg:self-start">
                  <div className="relative overflow-hidden rounded-card" style={{ aspectRatio: "4 / 3" }}>
                    <Image src={stay.events.image.src} alt={stay.events.image.alt} fill quality={85} sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" style={{ objectPosition: stay.events.image.position }} />
                  </div>
                  {stay.events.image.caption && <figcaption className="text-body-sm text-fg-muted">{stay.events.image.caption}</figcaption>}
                </figure>
              ) : (
                <p className="text-body text-fg-secondary lg:col-span-5 lg:col-start-8 lg:self-end">{stay.events.note}</p>
              )}
            </div>
          </section>
        )}

        {/* one photo is already the hero: a gallery of it alone adds nothing */}
        {galleryFor(stay.slug, site.galleries, site.stayPages).length > 1 && <Gallery photos={galleryFor(stay.slug, site.galleries, site.stayPages)} />}

        <Reviews slugs={[stay.slug]} />

        {/* Nearby and getting there */}
        <section className="section border-t border-line-subtle" aria-labelledby="nearby-title">
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
            {stay.nearby && (
            <div className="grid content-start gap-4">
              <h2 id="nearby-title" className="font-heading text-h3 text-fg-primary">
                {stay.nearby.heading}
              </h2>
              <Table rows={stay.nearby.rows} caption={`${stay.nearby.heading}: ${property.name}`} />
              {stay.nearby.note && <p className="text-body-sm text-fg-muted">{stay.nearby.note}</p>}
              {stay.nearby.guide && (
                <PageLink className="text-link justify-self-start" href={stay.nearby.guide.href}>
                  {stay.nearby.guide.label} <Arrow />
                </PageLink>
              )}
            </div>
            )}
            {/* without "nearby", the table and the address share the row, so neither sits alone in half the page */}
            <div className={stay.nearby ? "grid content-start gap-4" : "contents"}>
              <div className="grid content-start gap-4">
                <h2 id={stay.nearby ? undefined : "nearby-title"} className="font-heading text-h3 text-fg-primary">{stay.gettingThere.heading}</h2>
                <Table rows={stay.gettingThere.rows} caption="Getting there" />
              </div>
              <div className={`grid content-start gap-4 ${stay.nearby ? "" : "lg:pt-14"}`}>
                <p className="text-body text-fg-secondary">{stay.gettingThere.note}</p>
                <address className="not-italic text-body text-fg-primary" {...vAttr(`${stay.slug}:address`)}>
                  {stay.gettingThere.address}
                </address>
                {directions && (
                  <a className="text-link justify-self-start" href={directions} target="_blank" rel="noopener noreferrer" {...vAttr(`${stay.slug}:directions`)}>
                    Get directions <Arrow />
                  </a>
                )}
              </div>
            </div>
            {(cid || stay.gettingThere.mapQuery) && (
              <div className="lg:col-span-2">
                <StayMap cid={cid} query={stay.gettingThere.mapQuery} name={property.name} />
              </div>
            )}
          </div>
        </section>

        {/* Before you travel: the one dark block on the page, because it decides how the arrival goes */}
        <section className="section pt-0 lg:pt-0" aria-labelledby="before-title">
          <div className="wrap">
            <BeforeYouTravel data={stay.beforeYouTravel} photo={stay.beforeYouTravel.route?.activityPhoto ? stay.activity?.image : undefined} />
          </div>
        </section>

        {/* Cancellation and FAQ */}
        <section className="section border-t border-line-subtle" aria-labelledby={stay.cancellation ? "cancel-title" : "faq-title"}>
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
            {stay.cancellation && (
            <div className="grid content-start gap-4 lg:col-span-4">
              <h2 id="cancel-title" className="font-heading text-h3 text-fg-primary">
                {stay.cancellation.heading}
              </h2>
              <ul className="grid gap-2 text-body text-fg-primary">
                {stay.cancellation.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="text-body-sm text-fg-secondary" {...vAttr(`${stay.slug}:cancellation`)}>
                {stay.cancellation.note}
              </p>
            </div>
            )}
            <div className={stay.cancellation ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-8 lg:col-start-3"}>
              <h2 id="faq-title" className="mb-4 font-heading text-h3 text-fg-primary">Questions</h2>
              <div className="divide-y divide-line-subtle border-y border-line-subtle">
                {stay.faqs.map((f) => (
                  <details key={f.q} className="faq group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-heading text-h5 text-fg-primary">
                      {f.q}
                      <span aria-hidden="true" className="transition-transform duration-(--duration-fast) group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="max-w-narrow pb-6 text-body text-fg-secondary">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* The closing enquiry band */}
        <section id="plan-your-stay" className="section bg-surface-subtle" aria-labelledby="plan-title">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="grid content-start gap-5 lg:col-span-4">
              <h2 id="plan-title" className="font-heading text-h2 text-fg-primary">
                {stay.plan.heading}
              </h2>
              <p className="text-body-lg text-fg-secondary">{stay.plan.text}</p>
              <a className="-my-3 flex items-center gap-3 py-3 font-ui text-ui text-fg-primary underline-offset-4 hover:underline" href={telHref(desk)}>
                <PhoneIcon className="size-5 flex-none" /> Call {desk.label}
              </a>
              {/* Citrine's main phone and email on every stay page (client, 2026-12-07, for Neelagiri) */}
              <a className="-my-3 flex items-center gap-3 py-3 font-ui text-ui text-fg-primary underline-offset-4 hover:underline" href={mailHref}>
                <MailIcon className="size-5 flex-none" /> {contact.email}
              </a>
            </div>
            <div className="self-start rounded-card bg-surface-raised p-6 md:p-8 lg:col-span-7 lg:col-start-6">
              <EnquiryForm layout="inline" prefill={{ property: stay.slug }} whatsapp={false} />
            </div>
          </div>
        </section>

        {/* Elsewhere with Citrine: photo cards, as on the coming-soon page */}
        {stay.alsoIn && (
          <section className="section" aria-labelledby="also-title">
            <div className="wrap grid gap-10">
              <h2 id="also-title" className="font-heading text-h2 text-fg-primary">
                {stay.alsoIn.heading}
              </h2>
              <ul className="cs-others">
                {stay.alsoIn.items.map((a) => {
                  const o = findProperty(a.slug);
                  if (!o) return null;
                  return (
                    <li key={o.slug} className="cs-other">
                      {o.image && (
                        <div className="relative aspect-3/2 overflow-hidden rounded-card">
                          <Image src={o.image.src} alt={o.image.alt} fill quality={85} sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" style={{ objectPosition: o.image.position }} />
                        </div>
                      )}
                      <p className="eyebrow text-fg-muted">{o.placeLine}</p>
                      <h3 className="font-heading text-h3 text-fg-primary">{o.name}</h3>
                      <p className="text-body text-fg-secondary">{a.text.charAt(0).toUpperCase() + a.text.slice(1)}{a.text.endsWith(".") ? "" : "."}</p>
                      {pagePath(o) ? (
                        <Link className="text-link justify-self-start" href={pagePath(o)!}>
                          Explore {o.name} <Arrow />
                        </Link>
                      ) : (
                        <EnquireLink property={o.slug} className="text-link justify-self-start">
                          Enquire about {o.name} <Arrow />
                        </EnquireLink>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
      <EnquirySheet whatsapp={false} />
      <JsonLd data={schema(stay, property, site, (await getPageDates())[`/stays/${stay.slug}`])} />
    </>
  );
}
