import Image from "@/components/Img";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { getSite } from "@/lib/cms";
import type { Offer } from "@/data/offers";
import { CheckIcon, PinIcon } from "../icons";
import { OfferPrice } from "./OfferPrice";

/**
 * One offer or package: its photo with what it is (and how long) on a glass label, where, what it gives, its terms folded
 * away, then an enquiry with the offer already named in the notes. A draft (data/offers.ts, shown only with drafts
 * switched on) says so on its face. `data-kind` and `data-themes` are for the filters on /offers.
 */
export async function OfferCard({ offer: o }: { offer: Offer }) {
  const { findProperty, pageExists } = await getSite();
  const place = o.property ? findProperty(o.property) : undefined;
  const label = `${o.kind === "offer" ? "Offer" : "Package"}${o.length ? ` · ${o.length}` : ""}`;
  return (
    <li className="offer-card" data-kind={o.kind} data-themes={(o.themes ?? []).join("|")}>
      <div className="offer-media">
        {o.image && <Image src={o.image.src} alt={o.image.alt} fill sizes="(min-width: 1024px) 430px, (min-width: 640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: o.image.position }} />}
        <span className="offer-badge">{label}</span>
      </div>
      <div className="offer-body">
        <p className="offer-place">
          <PinIcon className="size-4 flex-none" aria-hidden="true" />
          {place ? `${place.name}, ${place.place}` : "Any of our places"}
        </p>
        {!o.live && <p className="offer-draft">Draft for the client: not shown on the live site</p>}
        <h3 className="balance font-display text-h3 text-fg-primary">{o.title}</h3>
        <OfferPrice price={o.price} />
        <p className="text-body text-fg-secondary">{o.summary}</p>
        {o.includes.length > 0 && (
          <ul className="offer-includes" aria-label={`Included in ${o.title}`}>
            {o.includes.map((x) => (
              <li key={x}>
                <CheckIcon className="size-4 flex-none" aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
        )}
        <div className="offer-foot">
          {o.terms && (
            <details className="offer-terms">
              <summary>Terms</summary>
              <p>{o.terms}</p>
            </details>
          )}
          <EnquireLink
            property={o.property ?? ""}
            // without JavaScript: the place's own "Plan your stay", or the homepage's
            href={o.property && pageExists(`/stays/${o.property}`) ? `/stays/${o.property}#plan-your-stay` : "/#plan-your-stay"}
            note={`${o.kind === "offer" ? "Offer" : "Package"}: ${o.title}`}
            className="btn btn-secondary offer-cta"
          >
            Enquire<span className="sr-only"> about {o.title}</span>
          </EnquireLink>
        </div>
      </div>
    </li>
  );
}
