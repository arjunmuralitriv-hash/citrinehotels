// One-off (user, 2026-12-20): Our Team hierarchy in the live dataset. Sets only each member's group and position, and
// Smitha Prasad's title; photos, bios and names are left as the team entered them.
//   npx sanity exec scripts/cms-team-1220b.ts --with-user-token
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-01-01" });
// live document ids (some differ from the slugs in data/team.ts) → group, in order
const plan: [string, string][] = [
  ["teamMember-prasad-manjali", "Leadership"],
  ["teamMember-smitha-prasad", "Leadership"],
  ["teamMember-ashwadh-prasad", "Executive Director"],
  ["teamMember-samson-benedict", "Corporate team"],
  ["teamMember-rajeev-vr", "Corporate team"],
  ["teamMember-anaswar", "Sales and Marketing"],
  ["teamMember-anju", "Sales and Marketing"],
  ["teamMember-rajeev-mr", "Reservations"],
  ["teamMember-shivapriya", "Reservations"],
  ["teamMember-anu", "Accounts"],
  ["teamMember-sarath", "Unit heads"],
  ["teamMember-kiran-menon", "Unit heads"],
  ["teamMember-shaji", "Unit heads"],
];
const live: string[] = await client.fetch(`*[_type == "teamMember" && !(_id in path("drafts.**"))]._id`);
const unknown = live.filter((id) => !plan.some(([p]) => p === id));
const missing = plan.filter(([id]) => !live.includes(id)).map(([id]) => id);
if (unknown.length || missing.length) throw new Error(`not in the plan: ${unknown.join(", ")}; not live: ${missing.join(", ")}`);
const tx = client.transaction();
plan.forEach(([id, group], i) => tx.patch(id, (p) => p.set({ group, order: i + 1, ...(id === "teamMember-smitha-prasad" && { title: "Joint Managing Director" }) })));
const res = await tx.commit();
console.log("done", res.results.length, "patched");
