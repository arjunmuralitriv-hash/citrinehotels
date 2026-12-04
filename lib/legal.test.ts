// The Cookie Policy lists every key the site stores in the browser: a new key in the code must be added there too.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { storageKeys, legalLinks } from "../data/legal.ts";
import { pageExists } from "../data/pages.ts";

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) && !f.endsWith(".test.ts") ? [p] : [];
  });

test("every browser storage key in the code is listed in the Cookie Policy", () => {
  const listed = new Set(storageKeys.map((k) => k.name));
  const found = new Set<string>();
  for (const f of [...files("components"), ...files("lib"), ...files("app")]) {
    for (const m of readFileSync(f, "utf8").matchAll(/["'`](citrine-[a-z-]+)["'`]/g)) found.add(m[1]);
  }
  const missing = [...found].filter((k) => !listed.has(k));
  assert.deepEqual(missing, [], `not in data/legal.ts storageKeys: ${missing.join(", ")}`);
});

test("the legal pages exist", () => {
  for (const l of legalLinks) assert.ok(pageExists(l.href), l.href);
});

test("cookie settings offer a switch for every consent group the site checks", async () => {
  const { cookieSettings } = await import("../data/legal.ts");
  const { noConsent } = await import("./consent.ts");
  const offered = cookieSettings.options.filter((o) => !o.fixed).map((o) => o.key).sort();
  assert.deepEqual(offered, Object.keys(noConsent).sort());
});
