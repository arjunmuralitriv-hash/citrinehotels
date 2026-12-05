import { Studio } from "./Studio";

export { metadata, viewport } from "next-sanity/studio";

/** The CMS at /studio (sanity.config.ts). Not linked from the site and not indexed (robots.ts). */
export default function StudioPage() {
  return <Studio />;
}
