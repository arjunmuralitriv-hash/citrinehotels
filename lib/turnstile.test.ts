// The Turnstile server check (lib/turnstile.ts). Run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { verifyTurnstile } from "./turnstile.ts";

const reply = (body: unknown) => (async () => new Response(JSON.stringify(body))) as unknown as typeof fetch;

test("off without a secret, so every enquiry passes", async () => {
  assert.equal(await verifyTurnstile(undefined, undefined, null, reply({ success: false })), true);
});

test("with a secret, only a token Cloudflare accepts passes", async () => {
  assert.equal(await verifyTurnstile("tok", "s", "1.2.3.4", reply({ success: true })), true);
  assert.equal(await verifyTurnstile("tok", "s", null, reply({ success: false })), false);
  assert.equal(await verifyTurnstile("", "s", null, reply({ success: true })), false);
  assert.equal(await verifyTurnstile(42, "s", null, reply({ success: true })), false);
  const down = (async () => {
    throw new Error("offline");
  }) as unknown as typeof fetch;
  assert.equal(await verifyTurnstile("tok", "s", null, down), false);
});
