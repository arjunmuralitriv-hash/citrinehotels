// Tag Manager loads only with Analytics consent, after Google's consent defaults, and not twice.
import { test } from "node:test";
import assert from "node:assert/strict";

process.env.NEXT_PUBLIC_GTM_ID = "GTM-5VBB84PZ";
const scripts: string[] = [];
const g = globalThis as Record<string, unknown>;
g.window = g;
g.document = { createElement: () => ({}), head: { appendChild: (s: { src: string }) => scripts.push(s.src) } };
const { applyTrackers, loaded, needsReload } = await import("./trackers.ts");
const off = { analytics: false, marketing: false } as Parameters<typeof applyTrackers>[0];
const on = { ...off, analytics: true };

test("Tag Manager waits for Analytics consent, then loads once with consent mode first", () => {
  applyTrackers(off);
  assert.deepEqual(scripts, []);
  applyTrackers(on);
  applyTrackers(on);
  assert.deepEqual(scripts, ["https://www.googletagmanager.com/gtm.js?id=GTM-5VBB84PZ"]);
  const layer = (g.dataLayer as unknown[]).map((e) => (e && typeof e === "object" && "length" in e ? Array.from(e as ArrayLike<unknown>) : e));
  assert.deepEqual((layer[0] as unknown[]).slice(0, 2), ["consent", "default"]);
  assert.equal((layer[0] as Record<string, string>[])[2].ad_storage, "denied");
  assert.ok(layer.some((e) => (e as { event?: string }).event === "gtm.js"));
  assert.ok(loaded.gtm && needsReload(off));
});
