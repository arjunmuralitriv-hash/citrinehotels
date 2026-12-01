// Writes public/review/register.json from copy/verify-register.md: { id, status, claim, ask } per row, plain text.
// Fetched only by review mode (?review=1); no page HTML carries it. Run by `npm run register` and before every build.
import { readFileSync, writeFileSync } from "node:fs";

const md = readFileSync("copy/verify-register.md", "utf8");
const plain = (s) => s.replace(/`/g, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
const rows = md
  .split("\n")
  .filter((l) => /^\| [A-Z]{1,2}-\d+ \|/.test(l))
  .map((l) => l.split("|").slice(1, -1).map(plain))
  .map(([id, claim, , status, , ask]) => ({ id, status, claim, ask }));
if (!rows.length) throw new Error("no register rows found in copy/verify-register.md");
writeFileSync("public/review/register.json", JSON.stringify(rows));
console.log(`register: ${rows.length} items`);
