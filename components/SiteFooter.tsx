import { getSite } from "@/lib/cms";
import { legalLinks } from "@/data/legal";
import { contact, mailHref, officeLine, telHref } from "@/config/contact";
import { LogoFull } from "./Logo";
import { vAttr } from "@/data/verify";
import { groupSites } from "@/config/site";
import { ChevronIcon, MailIcon, PhoneIcon } from "./icons";

/** The year, cached so the static page can prerender it (Cache Components rejects a bare new Date() at prerender). */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
    <path d="M2 9h4v12H2Z" />
    <path d="M2 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
  </svg>
);
const social: Record<string, () => React.JSX.Element> = { Instagram: InstagramIcon, LinkedIn: LinkedInIcon, Facebook: FacebookIcon };

type Item = { label: string; href?: string; note?: string; external?: boolean };
/** A link group; `sections` splits it under small labels (stays by country). */
type Group = { id: string; title: string; items: Item[]; sections?: { label: string; items: Item[] }[] };

/**
 * The close of every page, in two fields. A light band: the logo at full presence (the raster and its black tagline stay
 * on a light ground, as the logo rule requires), one line of brand voice and the two ways to reach a person, large.
 * Then deep ink: a disciplined link grid and a bottom bar. Links come only from pages that exist (data/pages.ts), so the
 * footer never points at a 404; stays are grouped by country from the data. Phones get the link groups as an accordion.
 * Left out until the client answers: +91 73567 77861 (its purpose is not stated anywhere), the office street address,
 * the Instagram handle, "For hotel owners". The bottom bar links the legal pages (data/legal.ts).
 */
export async function SiteFooter() {
  const { countries, pagePath, properties, pageExists, home } = await getSite();
  const footer = home.footer;
  const live = (xs: { label: string; href: string }[]) => xs.filter((x) => pageExists(x.href));
  const groups: Group[] = [
    {
      id: "footer-stays",
      title: "Stays",
      items: [],
      sections: countries.map((c) => ({ label: c, items: properties.filter((p) => p.country === c).map((p) => ({ label: p.name, href: pagePath(p) })) })),
    },
    { id: "footer-events", title: footer.titles.events, items: live(footer.events) },
    { id: "footer-offers", title: footer.titles.offers, items: live(footer.offers) },
    // the group's other sites go out of the site, so they are not checked against its pages (config/site.ts)
    { id: "footer-company", title: footer.titles.company, items: [...live(footer.company), ...groupSites.map((g) => ({ ...g, external: true }))] },
  ].filter((g) => g.items.length > 0 || g.sections?.length);
  const reach: Group = {
    id: "footer-reservations",
    title: "Reservations",
    items: [
      { label: contact.tollFree.label, href: telHref(contact.tollFree), note: `Toll free in India, ${contact.tollFreeHours.label}` },
      // one label over all the reservation mobiles, not repeated on each (user, 2026-12-09)
      ...contact.mobiles.map((m, i) => ({ label: m.label, href: telHref(m), note: i === 0 ? `Reservations, ${contact.reservationHours.label}` : undefined })),
      { label: contact.email, href: mailHref, note: "Email" },
      { label: officeLine, note: "Office" },
    ],
  };

  const list = (g: Group) =>
    g.sections ? (
      <div className="footer-sections">
        {[g.sections.slice(0, 1), g.sections.slice(1)].map((part, i) => (
          <div key={i} className="footer-sections-part">
            {part.map((sec) => (
              <div key={sec.label}>
                <h3 className="footer-sub">{sec.label}</h3>
                {items(sec.items)}
              </div>
            ))}
          </div>
        ))}
      </div>
    ) : (
      items(g.items)
    );
  const items = (xs: Item[]) => (
    <ul className="footer-list">
      {xs.map((x) => (
        <li key={x.label}>
          {x.note && <span className="footer-note">{x.note}</span>}
          {x.href ? (
            <a className="footer-link" href={x.href} {...(x.external && { target: "_blank", rel: "noopener" })}>
              {x.label}
              {x.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          ) : (
            <span className="footer-plain">{x.label}</span>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <footer id="site-footer">
      <section className="footer-close" aria-labelledby="footer-statement">
        <div className="wrap footer-close-grid">
          <div className="grid content-start gap-8">
            <span className="footer-logo">
              <LogoFull alt="Citrine Hotels and Resorts" sizes="(min-width: 1024px) 280px, 220px" />
            </span>
            <p id="footer-statement" className="footer-statement">
              {footer.statement}
            </p>
          </div>
          <ul className="footer-actions" aria-label="Reach a person">
            <li>
              <a className="footer-action" href={telHref(contact.tollFree)}>
                <PhoneIcon />
                <span>
                  Call {contact.tollFree.label}
                  <small>Toll free in India, {contact.tollFreeHours.label}</small>
                </span>
              </a>
            </li>
            <li>
              {/* Call, not WhatsApp, until the client confirms the number takes WhatsApp (copy/verify-register.md B-01) */}
              {/* every reservation mobile, under one label (user, 2026-12-09); each number is its own link */}
              <div className="footer-action footer-action-group">
                <PhoneIcon />
                <span>
                  {contact.mobiles.map((m) => (
                    <a key={m.label} href={telHref(m)}>
                      Call {m.label}
                    </a>
                  ))}
                  <small>Reservations, {contact.reservationHours.label}</small>
                </span>
              </div>
            </li>
            <li>
              <a className="footer-action" href={mailHref}>
                <MailIcon />
                <span>
                  {contact.email}
                  <small>Reservations by email</small>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="footer-ink">
        {/* desktop and tablet: the grid */}
        {/* three balanced columns: stays (by country), the site's other pages, reservations */}
        <div className="wrap footer-grid" data-no-overlap>
          {[groups.filter((g) => g.sections), groups.filter((g) => !g.sections), [reach]].map((col, i) => (
            <div key={i} className="footer-col">
              {col.map((g) => (
                <nav key={g.id} aria-labelledby={g.id}>
                  <h2 id={g.id} className="footer-heading">
                    {g.title}
                  </h2>
                  {list(g)}
                </nav>
              ))}
            </div>
          ))}
        </div>
        {/* phones: the same groups as an accordion (native disclosures, so they work without JavaScript) */}
        <div className="wrap footer-accordion">
          {[reach, ...groups].map((g) => (
            <details key={g.id} className="footer-fold" open={g === reach || undefined}>
              <summary>
                {g.title}
                <ChevronIcon />
              </summary>
              {list(g)}
            </details>
          ))}
        </div>

        <div className="wrap footer-bar">
          <p {...vAttr("company")}>
            © <Year /> {contact.company}
          </p>
          <ul className="footer-legal" aria-label="Legal" data-no-overlap>
            {legalLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <ul className="footer-social" aria-label="Citrine elsewhere">
            {contact.social.map((s) => {
              const Icon = social[s.label];
              return (
                <li key={s.href}>
                  <a className="footer-icon" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                    {Icon && <Icon />}
                    <span>{s.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a className="footer-top" href="#main">
            Back to top
            <ChevronIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
