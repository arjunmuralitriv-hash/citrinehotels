import { priceLabel, type Offer } from "@/data/offers";

/** An offer's price (data/offers.ts priceLabel), if it has one: ink type, no colour of its own, wraps on a narrow card. */
export function OfferPrice({ price }: { price: Offer["price"] }) {
  const label = priceLabel(price);
  if (!label) return null;
  return (
    <p className="offer-price">
      {label}
      {price?.note && <small>{price.note}</small>}
    </p>
  );
}
