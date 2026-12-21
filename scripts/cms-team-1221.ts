// One-off (user, 2026-12-21): Ashwadh Prasad moves into Leadership. Sets only his group.
//   npx sanity exec scripts/cms-team-1221.ts --with-user-token
import { getCliClient } from "sanity/cli";

const res = await getCliClient({ apiVersion: "2025-01-01" }).patch("teamMember-ashwadh-prasad").set({ group: "Leadership" }).commit();
console.log("done", res._id, res.group);
