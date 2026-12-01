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
  tollFree: { label: "1800 2020 166", tel: "18002020166" } satisfies Phone,
  mobiles: [
    { label: "+91 73567 77860", tel: "+917356777860" },
    { label: "+91 73567 77861", tel: "+917356777861" },
    { label: "+91 73567 77862", tel: "+917356777862" },
  ] satisfies Phone[],
  /**
   * NEEDS CLIENT: the live /rooms/ form sends WhatsApp to this number, but its own script says
   * "Replace with Client WhatsApp Number". Confirm which mobile takes WhatsApp before launch.
   */
  whatsapp: { label: "+91 73567 77860", number: "917356777860" },
  email: "crs@citrinehotels.com",
  office: "Trivandrum, Kerala",
  /** The registered name (client, 2026-12-01), for legal text only: copyright line, structured data legalName. */
  company: "Citrine Hospitality Ventures Private Limited",
  /** The team's reply time (client, 2026-12-01: "within 6 hours"); every reply promise uses it. */
  replyTime: "within 6 hours",
  social: [
    // client, 2026-12-01 (content/external/client-answers.md). LinkedIn, Facebook and YouTube wait for the client's links.
    { label: "Instagram", href: "https://www.instagram.com/citrinehotels/" },
  ],
} as const;

export const telHref = (p: Phone) => `tel:${p.tel}`;
export const whatsappHref = `https://wa.me/${contact.whatsapp.number}`;
export const mailHref = `mailto:${contact.email}`;
