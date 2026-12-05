/**
 * Which items on the site carry an unsure or conflicting claim, keyed to copy/verify-register.md (client, 2026-12-01:
 * "mark any and all info that is not sure, or has any discrepancy"). Components render only the IDs, as a data-verify
 * attribute; visitors see nothing. The register's text (claim, status, question) is fetched only in review mode
 * (?review=1, components/ReviewMode.tsx) from public/review/register.json, which scripts/build-register.mjs writes from
 * the register. lib/verify.test.ts checks every ID here exists in the register.
 */
import { contact, telHref, whatsappHref } from "../config/contact.ts";

export const verifyIds: Record<string, string[]> = {
  // whole site
  // B-05 (the legal name) closed by the client: Citrine Hospitality Ventures Private Limited (2026-12-01)
  "home:quotes": ["B-09"],
  "home:faq:How do I book a stay with Citrine?": ["B-01"],
  "home:feature:award": ["V-08"],
  "home:feature:activities": ["V-09"],
  "home:ways:Family holidays": ["ML-02"],
  "home:ways:Ayurveda and quiet": ["VV-02"],

  // each property's card and hero line (the fact or photo a register row questions)
  // W-01 closed by the client's fact sheet (2026-12-02)
  "property:neelagiri-heritage-calicut": ["N-02"], // N-01 closed by the client (2026-12-01)
  "property:vanya-nelliampathi": ["V-08", "V-12"],
  "property:anubhav-resort-munnar": ["AN-01"],
  "property:mango-lantern-kollam": ["ML-02"],
  "property:vishram-village-varkala": ["VV-01"],
  "property:lotus-desaru-beach-resort": ["LD-03"],
  "property:torres-de-selma-catalonia": ["TS-03"], // TS-01 closed: enquiries go to Citrine's form (2026-12-01)

  // Vanya's page
  "vanya-nelliampathi:eyebrow": ["B-04"],
  "vanya-nelliampathi:lede": ["V-12"],
  "vanya-nelliampathi:intro": ["V-10"],
  "vanya-nelliampathi:awards": ["V-08"],
  "vanya-nelliampathi:rooms": ["V-18"],
  "vanya-nelliampathi:roomPhoto:Bulbul": ["V-14"],
  // V-05 (the viewpoint photo's location) closed by the client: it is on Vanya's grounds (2026-12-01)
  "vanya-nelliampathi:address": ["V-11"],
  "vanya-nelliampathi:directions": ["B-10"],
  "vanya-nelliampathi:cancellation": ["V-07"],

  // Wave's page: what the client's fact sheet leaves open (copy/pages/stays-wave-water-front-resort-wayanad.md)
  "wave-water-front-resort-wayanad:h1": ["W-04"], // which name is on the gate
  "wave-water-front-resort-wayanad:rooms": ["W-07"], // room categories, sizes, which face the lake
  "wave-water-front-resort-wayanad:events": ["W-10"], // capacities and spaces
  "wave-water-front-resort-wayanad:address": ["W-11"], // postal address with PIN

  // Le Crown, Mango Lantern, Neelagiri: what their sources leave open (copy/pages/stays-<slug>.md)
  "le-crown-hotel-vagamon:rooms": ["LC-11"],
  "le-crown-hotel-vagamon:events": ["LC-05"],
  "le-crown-hotel-vagamon:address": ["LC-07", "LC-04"],
  "mango-lantern-kollam:intro": ["ML-14"],
  "mango-lantern-kollam:rooms": ["ML-05"],
  "mango-lantern-kollam:address": ["ML-08"],
  "neelagiri-heritage-calicut:rooms": ["N-06"],
  "neelagiri-heritage-calicut:address": ["N-09"],
  // the Maldives pages: what the fact sheets leave open (copy/pages/stays-<slug>.md), and the photos' permission
  "property:hondaafushi-island-resort": ["HF-05"],
  "property:filitheyo-island-resort": ["FT-05"],
  "property:medhufushi-island-resort": ["MF-04"],
  "property:canareef-resort-maldives": ["CR-04"],
  "hondaafushi-island-resort:rooms": ["HF-02", "HF-07"],
  "hondaafushi-island-resort:address": ["HF-04"],
  "filitheyo-island-resort:rooms": ["FT-02", "FT-06"],
  "filitheyo-island-resort:address": ["FT-01"],
  "medhufushi-island-resort:rooms": ["MF-05"],
  "medhufushi-island-resort:events": ["MF-03"],
  "medhufushi-island-resort:address": ["MF-01"],
  "canareef-resort-maldives:rooms": ["CR-05", "CR-07"],
  "canareef-resort-maldives:events": ["CR-02"],
  "canareef-resort-maldives:address": ["CR-01"],
  "canareef-resort-maldives:h1": ["CR-06"],

  // Lotus Desaru's page: items the client's fact sheet itself flags as unconfirmed or third-party (user, 2026-12-01)
  "lotus-desaru-beach-resort:lede": ["LD-16"],
  "lotus-desaru-beach-resort:item:Sauna and steam": ["LD-14"],
  "lotus-desaru-beach-resort:item:More to try": ["LD-15"],
  "lotus-desaru-beach-resort:directions": ["LD-04"],

  // Torres de Selma's page: what the property's site leaves open (copy/pages/stays-torres-de-selma-catalonia.md)
  "torres-de-selma-catalonia:rooms": ["TS-06"], // how many guests each room sleeps
  "torres-de-selma-catalonia:events": ["TS-07"], // the largest group the estate takes
  "torres-de-selma-catalonia:cancellation": ["TS-08"], // whether the terms apply to enquiries through Citrine
  "torres-de-selma-catalonia:address": ["TS-02"], // pin from the property's Google listing; the client to confirm

  // events
  "venue:wave-water-front-resort-wayanad": ["W-03"],
  "venue:amritha-heritage-thiruvananthapuram": ["AM-01"],
  // LD-06 (793 units) closed by the client's fact sheet (2026-12-01)
  "events:step:coordinator": ["B-11"],
  "events:step:visit": ["B-12"],
  "events:incentive": ["B-13"],
  "events:services:weddings": ["B-56"],
};

/** Links tagged by where they go, wherever they appear (applied by the review script, not rendered). */
export const verifyLinks: Record<string, string[]> = {
  [whatsappHref]: ["B-01"],
  [telHref(contact.tollFree)]: ["B-03"],
};

/** Props for a tagged element: the IDs only, never the register's text. */
export const vAttr = (key: string) => (verifyIds[key] ? { "data-verify": verifyIds[key].join(" ") } : {});
