/**
 * Site-wide contact details: the one place to change phone numbers, WhatsApp and email.
 * Every value is copied from the live site's header and footer (content/global.md).
 */

export type Phone = {
  /** As shown to guests. */
  label: string;
  /** E.164 digits for the tel: link. */
  tel: string;
};

export const contact = {
  /** Live (client, 2026-12-07). */
  tollFree: { label: "1800 2020 166", tel: "18002020166" } satisfies Phone,
  /** The reservation desk's hours (client, 2026-12-07); the days are not stated yet. */
  reservationHours: { label: "9 am to 6 pm", opens: "09:00", closes: "18:00" },
  /** The toll-free line is answered round the clock (user, 2026-12-08). */
  tollFreeHours: { label: "24/7", opens: "00:00", closes: "23:59" },
  /** The reservation desk; every one of these numbers is also on WhatsApp (user, 2026-12-10). */
  mobiles: [
    { label: "+91 73567 77860", tel: "+917356777860" },
    { label: "+91 73567 77861", tel: "+917356777861" },
    { label: "+91 73567 77862", tel: "+917356777862" },
  ] satisfies Phone[],
  /** The main WhatsApp line (client, 2026-12-01): Vanya and every place without its own line (whatsappFor, below). */
  whatsapp: { label: "+91 73567 77860", number: "917356777860" },
  email: "crs@citrinehotels.com",
  office: "Trivandrum, Kerala",
  /** The office's street address (user, 2026-12-06); also the registered (legal) office (client, 2026-12-07). */
  officeAddress: { street: "93/1744, VV Road, Pattoor, Pettah PO", locality: "Trivandrum", region: "Kerala", postalCode: "695024" },
  /** The registered name (client, 2026-12-01), for legal text only: copyright line, structured data legalName. */
  company: "Citrine Hospitality Ventures Private Limited",
  /** The team's reply time (client, 2026-12-01: "within 6 hours"); every reply promise uses it. */
  replyTime: "within 6 hours",
  social: [
    // client, 2026-12-01 (content/external/client-answers.md); LinkedIn and Facebook from the user, 2026-12-02. YouTube waits.
    { label: "Instagram", href: "https://www.instagram.com/citrinehotels/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/citrinehotelsandresorts/" },
    { label: "Facebook", href: "https://www.facebook.com/citrinehospitality/" },
  ],
} as const;

export const telHref = (p: Phone) => `tel:${p.tel}`;
export const whatsappHref = `https://wa.me/${contact.whatsapp.number}`;
/** wa.me link for a desk number (they are all on WhatsApp). */
export const waHref = (p: Phone) => `https://wa.me/${p.tel.replace("+", "")}`;
export const mailHref = `mailto:${contact.email}`;
const a = contact.officeAddress;
export const officeLine = `${a.street}, ${a.locality} ${a.postalCode}, ${a.region}`;

/**
 * WhatsApp by property (client, 2026-12-01): Neelagiri Heritage +91 73567 77861, Wave +91 90723 17775; Vanya and every
 * other place +91 73567 77860 (contact.whatsapp).
 */
const whatsappByProperty: Record<string, string> = {
  "neelagiri-heritage-calicut": "917356777861",
  "wave-water-front-resort-wayanad": "919072317775",
};
export const whatsappNumberFor = (slug?: string) => (slug && whatsappByProperty[slug]) || contact.whatsapp.number;
/** A wa.me link to the right line, with the guest's first message written for them. */
export const whatsappFor = (slug?: string, text?: string) => `https://wa.me/${whatsappNumberFor(slug)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
