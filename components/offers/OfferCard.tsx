import Image from "@/components/Img";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { findProperty } from "@/data/properties";
import type { Offer } from "@/data/offers";
import { pageExists } from "@/data/pages";

/**
 * One offer or package: its photo where it has one, what it is and where, what it gives, then an enquiry with the offer
 * already named in the notes. A draft (data/offers.ts, shown only with drafts switched on) says so on its face.
 */
export function OfferCard({ offer: o }: { offer: Offer }) {
  const place = o.property ? findProperty(o.property) : undefined;
  return (
    <li className="card offer-card">
      {o.image && (
        <div className="card-media relative aspect-4/3 overflow-hidden">
          <Image src={o.image.src} alt={o.image.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: o.image.position }} />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="eyebrow text-fg-muted">
          {o.kind === "offer" ? "Offer" : "Package"} · {place ? `${place.name}, ${place.place}` : "Any of our places"}
        </p>
        {!o.live && <p className="offer-draft">Draft for the client: not shown on the live site</p>}
        <h3 className="font-heading text-h4 text-fg-primary">{o.title}</h3>
        <p className="text-body text-fg-secondary">{o.summary}</p>
        {o.includes.length > 0 && (
          <ul className="offer-includes" aria-label={`Included in ${o.title}`}>
            {o.includes.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
        {o.terms && <p className="text-body-sm text-fg-muted">{o.terms}</p>}
        <EnquireLink
          property={o.property ?? ""}
          // without JavaScript: the place's own "Plan your stay", or the homepage's
          href={o.property && pageExists(`/stays/${o.property}`) ? `/stays/${o.property}#plan-your-stay` : "/#plan-your-stay"}
          note={`${o.kind === "offer" ? "Offer" : "Package"}: ${o.title}`} className="text-link mt-auto self-start pt-2">
          Enquire about this {o.kind} <span aria-hidden="true">→</span>
        </EnquireLink>
      </div>
    </li>
  );
}
