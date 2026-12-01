// Review-mode tags (data/verify.ts) against copy/verify-register.md. Run with `npm test`. The rendered behaviour (no
// marker for visitors, a marker for every tagged item in review mode) is docs/browser-checks-review.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { verifyIds, verifyLinks, vAttr } from "../data/verify.ts";

const register = new Set([...readFileSync("copy/verify-register.md", "utf8").matchAll(/^\| ([A-Z]{1,2}-\d+) \|/gm)].map((m) => m[1]));

test("every tagged ID exists in the register", () => {
  for (const [key, ids] of [...Object.entries(verifyIds), ...Object.entries(verifyLinks)])
    for (const id of ids) assert.ok(register.has(id), `${key}: ${id} is not in copy/verify-register.md`);
});

test("the page carries IDs only, never the register's text", () => {
  for (const key of Object.keys(verifyIds)) assert.match(vAttr(key)["data-verify"]!, /^[A-Z]{1,2}-\d+( [A-Z]{1,2}-\d+)*$/);
  assert.deepEqual(vAttr("no such item"), {});
});

test("review mode's register data matches the register", () => {
  assert.ok(existsSync("public/review/register.json"), "run npm run register");
  const rows = JSON.parse(readFileSync("public/review/register.json", "utf8")) as { id: string; status: string }[];
  assert.deepEqual(new Set(rows.map((r) => r.id)), register);
  for (const r of rows) assert.match(r.status, /^(UNCONFIRMED|DISCREPANCY|OLD SITE ONLY|MISSING|RESOLVED \d{4}-\d{2}-\d{2})$/, r.id);
  // a row the client has answered stays in the register for the record but is no longer marked on the site
  const resolved = new Set(rows.filter((r) => r.status.startsWith("RESOLVED")).map((r) => r.id));
  const tagged = [...Object.values(verifyIds), ...Object.values(verifyLinks)].flat();
  assert.deepEqual(tagged.filter((id) => resolved.has(id)), []);
});
