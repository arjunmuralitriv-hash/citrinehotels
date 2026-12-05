"use client";
/**
 * The CMS's editing app (Sanity Studio), served by the site at /studio (app/studio). Editors sign in with the Sanity
 * account they were invited with (docs/cms-setup.md).
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./lib/cms/env";
import { schemaTypes } from "./sanity/schema";

export default defineConfig({
  name: "citrine",
  title: "Citrine Hotels and Resorts",
  basePath: "/studio",
  projectId: projectId || "unset",
  dataset,
  // one Homepage document, opened directly: it can't be duplicated, deleted or created a second time
  schema: { types: schemaTypes, templates: (all) => all.filter((t) => t.schemaType !== "homePage") },
  document: {
    actions: (all, { schemaType }) => (schemaType === "homePage" ? all.filter(({ action }) => action !== "delete" && action !== "duplicate" && action !== "unpublish") : all),
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([S.listItem().title("Homepage").id("homePage").child(S.document().schemaType("homePage").documentId("homePage")), S.divider(), ...S.documentTypeListItems().filter((i) => i.getId() !== "homePage")]),
    }),
  ],
});
