import { test } from "node:test";
import assert from "node:assert/strict";
import { jsonLd } from "./json-ld.ts";

test("CMS text cannot close the JSON-LD script element, and the data survives", () => {
  const data = { name: "</script><script>alert(1)</script>", note: "a < b" };
  const out = jsonLd(data);
  assert.ok(!out.includes("<"));
  assert.deepEqual(JSON.parse(out), data);
});
