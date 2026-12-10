import type { Metadata } from "next";
import { PhotoHero } from "@/components/PhotoHero";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { JsonLd } from "@/components/JsonLd";
import { getSite } from "@/lib/cms";
import { contact, mailHref, officeLine, telHref, waHref, whatsappFor } from "@/config/contact";
import { shareImage } from "@/config/site";
import { faqPage, graph, webPage } from "@/lib/schema";

const title = "Contact Citrine Hotels and Resorts";
const description = `Call, WhatsApp or email Citrine's reservations team for any of our places. Toll free in India ${contact.tollFreeHours.label}; we reply ${contact.replyTime}.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title, description, url: "/contact", images: [shareImage] },
};

// every answer comes from config/contact.ts, so a changed number or hour changes here too
const faqs = [
  { q: "How do I contact Citrine Hotels and Resorts?", a: `Call ${contact.tollFree.label} (toll free in India, ${contact.tollFreeHours.label}), call or WhatsApp the reservations desk on ${contact.mobiles.map((m) => m.label).join(", ")} (calls ${contact.reservationHours.label}, WhatsApp any time), or email ${contact.email}.` },
  { q: "How quickly will Citrine reply?", a: `Our team replies to enquiries ${contact.replyTime}.` },
  { q: "Where is Citrine's office?", a: `${contact.company}, ${officeLine}, India.` },
];

const Arrow = () => <span aria-hidden="true">→</span>;

/** /contact: every way to reach the reservations team, each place's WhatsApp line, the office, and where events and owners go. */
export default async function Contact() {
  const { countries, properties, pagePath, pageExists } = await getSite();
  const ways = [
    { title: "Toll free in India", links: [{ label: contact.tollFree.label, href: telHref(contact.tollFree) }], note: `Open ${contact.tollFreeHours.label}` },
    // the desk numbers are also its WhatsApp lines, so each number offers both
    { title: "Call or WhatsApp", links: contact.mobiles.map((m) => ({ label: m.label, href: telHref(m), wa: waHref(m) })), note: `Calls ${contact.reservationHours.label}, WhatsApp any time` },
    { title: "Email", links: [{ label: contact.email, href: mailHref }], note: `We reply ${contact.replyTime}` },
  ];
  const more = [
    { title: "Weddings and events", text: "Weddings, conferences, offsites and incentive trips, at our places or wherever you need them.", href: "/weddings-and-events#plan-your-event", label: "Send an event brief" },
    { title: "Hotel and resort owners", text: "Own a property or opening one? Talk to us about working together.", href: "/partner-with-us", label: "Partner with Citrine" },
    { title: "Careers", text: "Open positions and how to apply.", href: "/careers", label: "See careers" },
  ].filter((x) => pageExists(x.href.split("#")[0]));

  return (
    <>
      <JsonLd data={webPage({ path: "/contact", name: title, description, crumb: "Contact", type: "ContactPage", image: "/images/brand/hospitality-lobby.webp" })} />
      <JsonLd data={graph(faqPage(faqs))} />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <PhotoHero id="contact-title" image={{ src: "/images/brand/hospitality-lobby.webp" }} title="Contact us" intro={`Tell us where and when, or ask us anything. Call, WhatsApp or write, and our team will reply ${contact.replyTime}.`} />

        <section className="section" aria-labelledby="ways-title">
          <div className="wrap grid gap-10">
            <h2 id="ways-title" className="info-h2">Reservations</h2>
            <ul className="info-cards" data-no-overlap>
              {ways.map((w) => (
                <li key={w.title}>
                  <h3 className="font-heading text-h4 text-fg-primary">{w.title}</h3>
                  {w.links.map((l) =>
                    "wa" in l ? (
                      <span key={l.href} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <a className="text-link break-words" href={l.href} aria-label={`Call ${l.label}`}>{l.label}</a>
                        <a className="text-link text-body-sm" href={l.wa} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${l.label}`}>WhatsApp <Arrow /></a>
                      </span>
                    ) : (
                      <a key={l.href} className="text-link justify-self-start break-words" href={l.href}>{l.label}</a>
                    ),
                  )}
                  <p className="text-body-sm text-fg-muted">{w.note}</p>
                </li>
              ))}
            </ul>
            <EnquireLink property="" href="/#plan-your-stay" className="btn btn-primary justify-self-start">
              Plan your stay
            </EnquireLink>
          </div>
        </section>

        {/* each place with its own WhatsApp line, grouped by country from the data, so it holds for more or fewer places */}
        <section className="section bg-surface-subtle" aria-labelledby="places-title">
          <div className="wrap grid gap-10">
            <div className="grid max-w-narrow gap-3">
              <h2 id="places-title" className="info-h2">Our places</h2>
              <p className="text-body-lg text-fg-secondary">Message the right team on WhatsApp, or open a place to see its rooms and send an enquiry.</p>
            </div>
            <div className="info-places" data-no-overlap>
              {countries.map((c) => (
                <div key={c} className="grid content-start gap-3">
                  <h3 className="font-heading text-h5 text-fg-muted">{c}</h3>
                  <ul className="grid gap-4">
                    {properties
                      .filter((p) => p.country === c)
                      .map((p) => (
                        <li key={p.slug} className="grid gap-1">
                          {pagePath(p) ? (
                            <a className="font-heading text-h5 text-fg-primary underline-offset-4 hover:underline" href={pagePath(p)}>{p.name}</a>
                          ) : (
                            <span className="font-heading text-h5 text-fg-primary">{p.name}</span>
                          )}
                          <span className="text-body-sm text-fg-muted">{p.placeLine}</span>
                          <a className="text-link justify-self-start text-body-sm" href={whatsappFor(p.slug, `Hello, I have a question about ${p.name}.`)} target="_blank" rel="noopener noreferrer">
                            WhatsApp <Arrow />
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="office-title">
          <div className="wrap grid gap-8 lg:grid-cols-12">
            <h2 id="office-title" className="info-h2 lg:col-span-5">Our office</h2>
            <address className="grid content-start gap-2 not-italic lg:col-span-7">
              <span className="font-heading text-h5 text-fg-primary">{contact.company}</span>
              <span className="text-body-lg text-fg-secondary">{officeLine}, India</span>
            </address>
          </div>
        </section>

        {more.length > 0 && (
          <section className="section bg-surface-subtle" aria-labelledby="more-title">
            <div className="wrap grid gap-10">
              <h2 id="more-title" className="info-h2">Something else</h2>
              <ul className="info-cards" data-no-overlap>
                {more.map((m) => (
                  <li key={m.title}>
                    <h3 className="font-heading text-h4 text-fg-primary">{m.title}</h3>
                    <p className="text-body text-fg-secondary">{m.text}</p>
                    <a className="text-link justify-self-start" href={m.href}>
                      {m.label} <Arrow />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="section" aria-labelledby="faq-title">
          <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-8">
            <h2 id="faq-title" className="font-heading text-h2 text-fg-primary lg:col-span-4">Questions</h2>
            <div className="divide-y divide-line-subtle border-y border-line-subtle lg:col-span-7 lg:col-start-6">
              {faqs.map((f) => (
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
        </section>
      </main>
      <SiteFooter />
      <EnquirySheet />
    </>
  );
}
