/**
 * The Sanity project the site reads, from the environment (see docs/cms-setup.md and .env.example). Without a project id
 * the site reads data/ instead, so builds and tests need no credentials.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2025-10-01";
export const cmsConfigured = projectId !== "";
/** Optional: a read token, for a private dataset. Server only. */
export const readToken = process.env.SANITY_API_READ_TOKEN || undefined;
/** Optional: another API host, for a local test dataset (scripts/cms-local.mjs). Never set on Vercel. */
export const apiHost = process.env.SANITY_API_HOST || undefined;
