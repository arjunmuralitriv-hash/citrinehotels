// One-off (user, 2026-12-20): add Sarath, Kiran Menon and Shaji to the live dataset and correct Anju's name. Creates only
// missing documents and patches only Anju's name, so nothing the team edited is overwritten.
//   npx sanity exec scripts/cms-team-1220.ts --with-user-token
import { getCliClient } from "sanity/cli";
import { localContent } from "../data/content.ts";
import { toDocuments } from "../lib/cms/seed.ts";

const client = getCliClient({ apiVersion: "2025-01-01" });
const add = ["sarath", "kiran-menon", "shaji"];
const docs = toDocuments(localContent, (img, type) => ({ _type: type, ...img })).filter((d) => add.some((s) => d._id === `teamMember-${s}`));
if (docs.length !== add.length) throw new Error(`expected ${add.length} documents, got ${docs.length}`);
// after Rajeev VR (5) and before the next member, as in data/team.ts
const tx = client.transaction();
docs.forEach((d, i) => tx.createIfNotExists({ ...d, order: 5 + (i + 1) / 10 }));
tx.patch("teamMember-anju", (p) => p.set({ name: "Anju Sabari Sreenath" }));
const res = await tx.commit();
console.log("done", res.results.map((r) => `${r.id} ${r.operation}`).join(", "));
