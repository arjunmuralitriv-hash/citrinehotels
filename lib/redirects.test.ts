import { test } from "node:test";
import assert from "node:assert/strict";
import { oldSiteRedirects } from "./redirects.ts";
import { localContent, sitePagesOf } from "../data/content.ts";

test("every old-site redirect lands on a page that exists, in one hop", () => {
  const pages = sitePagesOf(localContent);
  for (const [from, to] of Object.entries(oldSiteRedirects)) {
    assert.ok(pages.includes(to), `${from} → ${to} is not a page`);
    assert.ok(!(to in oldSiteRedirects), `${to} redirects again`);
    assert.ok(!pages.includes(from), `${from} is a live page`);
  }
});
