// Crawls the running site from every page in data/pages.ts, following internal links, and lists any that do not answer
// 200 (or a # anchor with no such id). Usage: node docs/crawl-links.mjs [baseUrl] [repoRoot]
import { pathToFileURL } from "node:url";
const [base = "http://localhost:3100", root = process.cwd()] = process.argv.slice(2);
const { sitePages } = await import(pathToFileURL(`${root}/data/pages.ts`).href);
const queue = [...sitePages], seen = new Set(queue), dead = [];
let links = 0;
while (queue.length) {
  const path = queue.shift();
  const res = await fetch(base + path, { redirect: "manual" });
  if (res.status !== 200) { dead.push(`${path}: ${res.status}`); continue; }
  if (!(res.headers.get("content-type") ?? "").includes("html")) continue;
  const html = await res.text();
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, raw] of html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) {
    const href = raw.replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|tel:|\/\/|\?)/.test(href)) continue;
    links++;
    if (href.startsWith("#")) { if (href.length > 1 && !ids.has(href.slice(1))) dead.push(`${path} → ${href} (no such id)`); continue; }
    const target = href.replace(/#.*$/, "");
    if (!seen.has(target)) { seen.add(target); queue.push(target); }
  }
}
console.log(`${seen.size} pages crawled, ${links} internal links, ${dead.length} dead`);
for (const d of dead) console.log(`DEAD ${d}`);
process.exit(dead.length ? 1 : 0);
