/** Structured data, built from the same typed content as the page so the two can't disagree. */
export function JsonLd({ data }: { data: object }) {
  // Escape "<" so no string in the data can close the script element.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}
