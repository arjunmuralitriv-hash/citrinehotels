/** Amenities as icons with their labels (data/amenities.ts). The icon is decorative; the label is always shown. */
import { amenityLabels, type AmenityKey } from "@/data/amenities";
import { amenityIcons } from "@/lib/amenity-icons";

export function AmenityIcon({ k, className = "" }: { k: AmenityKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      {amenityIcons[k].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

const FIRST = 8;
/** Collapse only when it hides a few: one tile behind "Show all" helps nobody. */
const COLLAPSE_AFTER = FIRST + 2;

/**
 * The property-wide panel: a calm grid of icon + label tiles. Past ten, all but eight sit in a native disclosure
 * ("Show all amenities"), so it opens without JavaScript and is announced as expanded or collapsed.
 */
export function AmenitiesPanel({ items, heading = "Amenities", id = "amenities-title" }: { items: AmenityKey[]; heading?: string; id?: string }) {
  if (!items.length) return null;
  const shown = items.length > COLLAPSE_AFTER ? items.slice(0, FIRST) : items;
  const tile = (k: AmenityKey) => (
    <li key={k} className="amenity-tile">
      <AmenityIcon k={k} className="amenity-icon" />
      <span>{amenityLabels[k]}</span>
    </li>
  );
  return (
    <section className="section border-t border-line-subtle" aria-labelledby={id}>
      <div className="wrap grid gap-10">
        <h2 id={id} className="font-heading text-h2 text-fg-primary">
          {heading}
        </h2>
        <ul className="amenity-grid">{shown.map(tile)}</ul>
        {shown.length < items.length && (
          <details className="amenity-more">
            <summary className="text-link">
              Show all amenities<span className="sr-only"> ({items.length - FIRST} more)</span>
            </summary>
            <ul className="amenity-grid mt-6">{items.slice(FIRST).map(tile)}</ul>
          </details>
        )}
      </div>
    </section>
  );
}

/** A room's amenities: a compact row of small icons with labels. Nothing renders for an empty list. */
/** `verify` gives a register ID for an amenity still to be confirmed (data/verify.ts); IDs only, no text. */
export function RoomAmenities({ items, room, verify }: { items?: AmenityKey[]; room: string; verify?: (k: AmenityKey) => string | undefined }) {
  if (!items?.length) return null;
  return (
    <ul className="room-amenities" aria-label={`In the ${room} room`}>
      {items.map((k) => (
        <li key={k} data-verify={verify?.(k)}>
          <AmenityIcon k={k} className="size-[18px] flex-none" />
          {amenityLabels[k]}
        </li>
      ))}
    </ul>
  );
}
