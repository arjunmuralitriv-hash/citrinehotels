"use client";
import { useState } from "react";
import Image from "@/components/Img";
import { useSite } from "../SiteData";
import { capacityLine, cardFacts, finderVenues, fitsBand, guestBands, occasionFilters, occasionLine, type Occasion } from "@/data/events";
import { empty } from "@/data/event-pages";
import { chooseVenue } from "@/lib/enquiry";
import { Listbox } from "../forms/Listbox";
import { useHydrated } from "../forms/popover";
import { vAttr } from "@/data/verify";

/**
 * The venue finder (copy/events-venues.md): featured venues only, filtered by occasion, guests and country. A venue drops
 * out of a guest band only when its confirmed capacity is below it; with none confirmed it stays, marked "Capacity: ask
 * us". Without JavaScript every venue is listed and the filters stay hidden.
 */
export function VenueFinder({ choices, blurb, ctaHref }: { choices: Occasion[]; blurb?: "weddings" | "meetings"; ctaHref: string }) {
  const hydrated = useHydrated();
  const site = useSite();
  const { pagePath } = site;
  const all = finderVenues(site, choices);
  const filters = occasionFilters.filter((f) => f.of.some((o) => choices.includes(o)) && all.some((v) => v.venue.occasions.some((o) => f.of.includes(o))));
  const countries = [...new Set(all.map((f) => f.property.country))];
  const [occasion, setOccasion] = useState("");
  const [guests, setGuests] = useState("");
  const [country, setCountry] = useState("");

  const of = filters.find((f) => f.label === occasion)?.of;
  const min = guestBands.find((b) => b.label === guests)?.min;
  const shown = all.filter((f) => (!of || f.venue.occasions.some((o) => of.includes(o))) && (!min || fitsBand(f.venue, min)) && (!country || f.property.country === country));

  const filter = (key: string, label: string, value: string, set: (v: string) => void, any: string, options: string[]) => (
    <div className="field">
      <span className="field-label" id={`finder-${key}-label`}>
        {label}
      </span>
      <Listbox id={`finder-${key}`} labelId={`finder-${key}-label`} value={value} onChange={set} options={[{ value: "", label: any }, ...options.map((o) => ({ value: o, label: o }))]} />
    </div>
  );

  return (
    <div className="grid gap-8">
      {hydrated && (
        <div className="finder-filters" role="group" aria-label="Filter venues">
          {filters.length > 1 && filter("occasion", "Occasion", occasion, setOccasion, "Any occasion", filters.map((f) => f.label))}
          {filter("guests", "Guests", guests, setGuests, "Not sure yet", guestBands.map((b) => b.label))}
          {countries.length > 1 && filter("country", "Country", country, setCountry, "Anywhere: suggest one", countries)}
        </div>
      )}
      <p className="sr-only" role="status">
        {shown.length === 1 ? "One venue" : `${shown.length} venues`} shown
      </p>
      {shown.length > 0 && (
        <ul className="venue-grid">
          {shown.map(({ venue: v, property: p }) => {
            const text = blurb && v.blurb[blurb];
            const image = v.image ?? p.image;
            return (
              <li key={p.slug} className="venue-card" data-venue={p.slug} {...vAttr(`venue:${p.slug}`)}>
                {image && (
                  <figure className="venue-media">
                    <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1024px) 440px, 100vw" style={{ objectPosition: image.position, filter: image.grade }} />
                  </figure>
                )}
                <div className="venue-body">
                  <p className="font-ui text-label text-fg-muted">{p.placeLine}</p>
                  <h3 className="font-heading text-h4 text-fg-primary">{p.name}</h3>
                  <p className="font-ui text-ui text-fg-secondary">{occasionLine(v)}</p>
                  {text ? (
                    <p className="text-body text-fg-secondary">{text.text}</p>
                  ) : (
                    <ul className="venue-facts">
                      {cardFacts(v).map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                  {/* capacity and links sit at the foot of every card, so they line up across a row */}
                  <div className="venue-foot">
                    <p className="font-ui text-ui text-fg-primary">Capacity: {v.largestConfirmed ? capacityLine(v) : "ask us"}</p>
                    <div className="venue-links">
                      {pagePath(p) && (
                        <a className="text-link" href={pagePath(p)}>
                          See the venue<span className="sr-only">: {p.name}</span>
                        </a>
                      )}
                      <a className="text-link" href={ctaHref} onClick={() => chooseVenue(p.slug)}>
                        {text?.cta ?? "Plan your event here"}
                        <span className="sr-only">: {p.name}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {shown.length === 0 && (
        <div className="callout grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <p className="text-body-lg text-white/90">{empty}</p>
          <a className="btn btn-secondary justify-self-start" href={ctaHref} onClick={() => chooseVenue("suggest")}>
            Send your brief
          </a>
        </div>
      )}
    </div>
  );
}
