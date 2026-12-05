/**
 * The first import: today's data/ content as Sanity documents (lib/cms/seed.ts), written as NDJSON for
 * `npx sanity dataset import` (docs/cms-setup.md). Photos are uploaded from public/ by the import itself.
 *
 *   node scripts/cms-seed.ts            → .sanity/seed.ndjson (photos as uploads, for a real dataset)
 *   node scripts/cms-seed.ts --local    → .sanity/seed-local.ndjson (photos as paths, for scripts/cms-local.mjs)
 *
 * Run it once, before the team starts editing: importing again with --replace overwrites their changes.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { localContent } from "../data/content.ts";
import { toDocuments, type ImageWriter } from "../lib/cms/seed.ts";

const local = process.argv.includes("--local");
const missing = new Set<string>();

const upload: ImageWriter = ({ src, width, height, ...rest }, type) => {
  const file = resolve("public" + src);
  if (!existsSync(file)) missing.add(src);
  return { _type: type, _sanityAsset: `image@${pathToFileURL(file).href}`, ...rest };
};
const asPath: ImageWriter = (img, type) => ({ _type: type, ...img });

const docs = toDocuments(localContent, local ? asPath : upload);
if (missing.size) throw new Error(`photos not found in public/: ${[...missing].join(", ")}`);
mkdirSync(".sanity", { recursive: true });
const out = local ? ".sanity/seed-local.ndjson" : ".sanity/seed.ndjson";
writeFileSync(out, docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
console.log(`${out}: ${docs.length} documents (${docs.filter((d) => d._type === "property").length} properties)`);
