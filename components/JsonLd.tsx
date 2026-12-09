import { jsonLd } from "@/lib/json-ld";

/** Structured data, built from the same typed content as the page so the two can't disagree. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}
