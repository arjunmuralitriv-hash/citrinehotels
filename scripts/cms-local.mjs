/**
 * A local stand-in for a Sanity dataset, to try the CMS wiring without a Sanity account: it answers the site's GROQ
 * queries (groq-js) from .sanity/seed-local.ndjson and, on a "publish", sends the site the same signed webhook Sanity
 * would. Test only; never deployed.
 *
 *   node scripts/cms-seed.ts --local && node scripts/cms-local.mjs        (listens on :3333)
 *   then run the site with NEXT_PUBLIC_SANITY_PROJECT_ID=local SANITY_API_HOST=http://localhost:3333
 *     SANITY_REVALIDATE_SECRET=<any> (same secret here) and SITE_URL=http://localhost:3100 here.
 *   POST /publish  with a document (or an array) as JSON → stored, then the webhook fires
 *   POST /delete?id=<_id>                               → removed, then the webhook fires
 */
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { parse, evaluate } from "groq-js";
import { encodeSignatureHeader } from "@sanity/webhook";

const port = Number(process.env.PORT || 3333);
const site = process.env.SITE_URL || "http://localhost:3100";
const secret = process.env.SANITY_REVALIDATE_SECRET;
const docs = new Map(
  readFileSync(".sanity/seed-local.ndjson", "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((d) => [d._id, d]),
);

async function webhook(doc) {
  if (!secret) return "no SANITY_REVALIDATE_SECRET: webhook not sent";
  const body = JSON.stringify({ _id: doc._id, _type: doc._type });
  const signature = await encodeSignatureHeader(body, Date.now(), secret);
  const res = await fetch(`${site}/api/revalidate`, { method: "POST", body, headers: { "content-type": "application/json", "sanity-webhook-signature": signature } });
  return `${res.status} ${await res.text()}`;
}

const json = (res, status, v) => (res.writeHead(status, { "content-type": "application/json" }), res.end(JSON.stringify(v)));
const read = (req) => new Promise((ok) => { let b = ""; req.on("data", (c) => (b += c)); req.on("end", () => ok(b)); });

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${port}`);
  try {
    if (url.pathname.includes("/data/query/")) {
      const body = req.method === "POST" ? JSON.parse(await read(req)) : null;
      const query = body?.query ?? url.searchParams.get("query");
      const params = body?.params ?? Object.fromEntries([...url.searchParams].filter(([k]) => k.startsWith("$")).map(([k, v]) => [k.slice(1), JSON.parse(v)]));
      const result = await (await evaluate(parse(query), { dataset: [...docs.values()], params })).get();
      return json(res, 200, { result, ms: 0 });
    }
    if (req.method === "POST" && url.pathname === "/publish") {
      const list = [JSON.parse(await read(req))].flat();
      for (const d of list) docs.set(d._id, d);
      return json(res, 200, { stored: list.map((d) => d._id), webhook: await webhook(list[0]) });
    }
    if (req.method === "POST" && url.pathname === "/delete") {
      const doc = docs.get(url.searchParams.get("id"));
      if (!doc) return json(res, 404, { error: "no such document" });
      docs.delete(doc._id);
      return json(res, 200, { deleted: doc._id, webhook: await webhook(doc) });
    }
    json(res, 404, { error: "not found" });
  } catch (err) {
    json(res, 400, { error: String(err) });
  }
}).listen(port, () => console.log(`local dataset: ${docs.size} documents on http://localhost:${port}, webhook → ${site}`));
