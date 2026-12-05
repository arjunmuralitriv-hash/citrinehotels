import { PortableText, type PortableTextComponents } from "next-sanity";
import Image from "@/components/Img";
import { assetImage } from "@/lib/cms/normalize";
import { dataset, projectId } from "@/lib/cms/env";
import type { Article } from "@/data/content";

/** "5 December 2026", from an ISO date. */
export const longDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

type BodyImage = { asset?: { _ref?: string }; alt?: string; caption?: string };

/** An article's body from the CMS (Portable Text): paragraphs, headings, lists, links and photos, in the site's type. */
const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="font-heading text-h3 text-fg-primary">{children}</h2>,
    h3: ({ children }) => <h3 className="font-heading text-h4 text-fg-primary">{children}</h3>,
    blockquote: ({ children }) => <blockquote className="border-l-2 border-line-subtle pl-5 font-heading text-h5 text-fg-primary">{children}</blockquote>,
  },
  marks: {
    link: ({ children, value }) => (
      <a className="text-link" href={value?.href}>
        {children}
      </a>
    ),
  },
  types: {
    siteImage: ({ value }: { value: BodyImage }) => {
      const img = value.asset?._ref ? assetImage(value.asset._ref, { projectId, dataset }) : undefined;
      if (!img) return null;
      return (
        <figure className="grid gap-3">
          <Image src={img.src} width={img.width} height={img.height} alt={value.alt ?? ""} sizes="(min-width: 800px) 760px, 92vw" className="h-auto w-full rounded-card" />
          {value.caption && <figcaption className="text-body-sm text-fg-muted">{value.caption}</figcaption>}
        </figure>
      );
    },
  },
};

export function ArticleBody({ body }: { body: Article["body"] }) {
  return (
    <div className="legal-section">
      <PortableText value={body} components={components} />
    </div>
  );
}
