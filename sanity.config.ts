"use client";
/**
 * The CMS's editing app (Sanity Studio), served by the site at /studio (app/studio). Editors sign in with the Sanity
 * account they were invited with (docs/cms-setup.md).
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./lib/cms/env";
import { schemaTypes } from "./sanity/schema";
import { icons } from "@sanity/icons";
import { Guide } from "./sanity/guide";

// the sidebar in plain words, in the order editors need it (user, 2026-12-08: "make it much more easier for people to understand")
const lists: [type: string, title: string, icon: keyof typeof icons][] = [
  ["property", "Our places", "pin"],
  ["offer", "Offers & packages", "tag"],
  ["job", "Job openings", "case"],
  ["article", "Journal articles", "document-text"],
  ["teamMember", "Team", "users"],
];
const more: typeof lists = [
  ["infoPage", "Brand pages (Our Story, Partner with us …)", "documents"],
  ["faq", "Homepage questions", "help-circle"],
];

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
          .items([
            S.listItem().title("Start here: how editing works").id("guide").icon(icons["info-outline"]).child(S.component(Guide).title("How editing works")),
            S.divider(),
            S.listItem().title("Homepage").id("homePage").icon(icons.home).child(S.document().schemaType("homePage").documentId("homePage")),
            ...lists.map(([type, title, icon]) => S.documentTypeListItem(type).title(title).icon(icons[icon])),
            S.divider(),
            ...more.map(([type, title, icon]) => S.documentTypeListItem(type).title(title).icon(icons[icon])),
          ]),
    }),
  ],
});
