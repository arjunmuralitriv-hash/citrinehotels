// Every internal link in every built page (the prerendered HTML of `next build`) goes to a page in data/pages.ts, a
// file in public/ or an id on the same page. Run after a build; with no build there is nothing to check.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { pageExists, sitePages } from "../data/pages.ts";

const built = (path: string) => `.next/server/app/${path === "/" ? "index" : path.slice(1)}.html`;

test("no internal link in the built pages 404s", { skip: !existsSync(built("/")) && "no build" }, () => {
  const dead: string[] = [];
  for (const path of sitePages) {
    assert.ok(existsSync(built(path)), `${path}: not prerendered`);
    const html = readFileSync(built(path), "utf8");
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    for (const [, raw] of html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) {
      const href = raw.replace(/&amp;/g, "&");
      if (/^(https?:|mailto:|tel:|\/\/)/.test(href)) continue;
      if (href.startsWith("#") || href.startsWith("?")) {
        if (href.length > 1 && href.startsWith("#") && !ids.has(href.slice(1))) dead.push(`${path} → ${href} (no such id)`);
        continue;
      }
      const bare = href.replace(/[?#].*$/, "");
      // a page the build made from CMS content (a place added in the Studio) counts, as data/pages.ts cannot list it
      if (pageExists(href) || existsSync(`public${bare}`) || (bare.startsWith("/") && existsSync(built(bare)))) continue;
      dead.push(`${path} → ${href}`);
    }
  }
  assert.deepEqual(dead, []);
});
