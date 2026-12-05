import { defineCliConfig } from "sanity/cli";

// For `npx sanity …` (dataset import, users, CORS): the same project as the site (.env.local).
export default defineCliConfig({ api: { projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production" } });
