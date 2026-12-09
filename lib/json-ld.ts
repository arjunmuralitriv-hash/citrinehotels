/** JSON for a <script type="application/ld+json">: every "<" becomes the six characters < (a JSON escape), so no CMS text can close the element. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
