import { Fragment } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { legalHero, legalLinks, legalMeta, type LegalBlock } from "@/data/legal";
import { PhotoHero } from "@/components/PhotoHero";
import { JsonLd } from "@/components/JsonLd";
import { webPage } from "@/lib/schema";

/** `[[…]]` in the drafts: a fact Citrine or its lawyer must give, shown as "To confirm" until it is filled in. */
function Text({ s }: { s: string }) {
  return s.split(/\[\[(.+?)\]\]/).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="legal-todo">
        To confirm: {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function Block({ b }: { b: LegalBlock }) {
  if ("p" in b) return <p><Text s={b.p} /></p>;
  if ("list" in b)
    return (
      <ul>
        {b.list.map((x) => (
          <li key={x}>
            <Text s={x} />
          </li>
        ))}
      </ul>
    );
  return (
    // a table too wide for a phone scrolls inside its own frame instead of running off the screen
    <div className="legal-table" tabIndex={0} role="region" aria-label={b.table.caption}>
      <table>
        <caption className="sr-only">{b.table.caption}</caption>
        <thead>
          <tr>
            {b.table.head.map((h) => (
              <th key={h} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {b.table.rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (i === 0 ? <th key={i} scope="row"><Text s={c} /></th> : <td key={i}><Text s={c} /></td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * A legal page (data/legal.ts): title, summary, version and date, a draft notice until a lawyer approves the text, the
 * contents, then the sections; the other legal pages close it. `children` takes a page's own controls (Cookie settings).
 */
export function LegalPage({ path, title, summary, sections = [], children }: { path: string; title: string; summary: string; sections?: { id: string; heading: string; blocks: LegalBlock[] }[]; children?: React.ReactNode }) {
  return (
    <>
      <JsonLd data={webPage({ path, name: title, description: summary, crumb: title, image: legalHero.src, dateModified: new Date(`${legalMeta.updated} UTC`).toISOString().slice(0, 10) })} />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <PhotoHero id="legal-title" image={legalHero} eyebrow="Legal" title={title} intro={summary} />
        <article className="section" aria-labelledby="legal-title">
          <div className="wrap legal">
            <header className="grid gap-5">
              <p className="text-body-sm text-fg-muted">
                Version {legalMeta.version} · Last updated {legalMeta.updated}
              </p>
              {legalMeta.draft && (
                <p className="legal-draft" role="note">
                  Draft for legal review. This page has not yet been approved by a lawyer, and the items marked “To confirm” are waiting for Citrine.
                </p>
              )}
            </header>

            {sections.length > 1 && (
              <nav className="legal-contents" aria-label="On this page">
                <p className="eyebrow text-fg-muted">On this page</p>
                <ol data-no-overlap>
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>{s.heading}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {children}

            {sections.map((s) => (
              <section key={s.id} id={s.id} className="legal-section" aria-labelledby={`${s.id}-title`}>
                <h2 id={`${s.id}-title`} className="font-heading text-h3 text-fg-primary">{s.heading}</h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} b={b} />
                ))}
              </section>
            ))}

            <nav className="legal-more" aria-label="Legal">
              <ul data-no-overlap>
                {legalLinks
                  .filter((l) => l.href !== path)
                  .map((l) => (
                    <li key={l.href}>
                      <a className="text-link" href={l.href}>
                        {l.label} <span aria-hidden="true">→</span>
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </article>
      </main>
      <SiteFooter />
      <EnquirySheet />
    </>
  );
}
