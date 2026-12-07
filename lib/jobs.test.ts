import { test } from "node:test";
import assert from "node:assert/strict";
import { applyHref, longDate, openJobs, todayIso, type Job } from "../data/jobs.ts";
import { localContent } from "../data/content.ts";
import { toContent } from "./cms/normalize.ts";
import { toDocuments } from "./cms/seed.ts";

const job = (id: string, deadline: string, live = true): Job => ({
  id, title: `Role ${id}`, department: "Front office", type: "Full-time", city: "Trivandrum", summary: "s", responsibilities: [], requirements: [], posted: "2026-12-01", deadline, live,
});

test("open jobs: live only, the deadline day included, soonest deadline first", () => {
  const list = [job("late", "2027-01-31"), job("today", "2026-12-08"), job("past", "2026-12-07"), job("draft", "2027-01-01", false)];
  assert.deepEqual(openJobs(list, "2026-12-08").map((j) => j.id), ["today", "late"]);
});

test("today is the date in India, and dates read in full", () => {
  assert.equal(todayIso(new Date("2026-12-08T19:00:00Z")), "2026-12-09"); // 00:30 the next day in India
  assert.equal(longDate("2026-12-31"), "31 December 2026");
  assert.equal(applyHref({ ...job("a", "2027-01-01"), title: "Chef & Cook" }), "mailto:crs@citrinehotels.com?subject=Application%3A%20Chef%20%26%20Cook");
});

test("a job opening survives the CMS round trip, its place and LinkedIn link included", () => {
  const j: Job = { ...job("sous-chef", "2027-02-01"), property: localContent.properties[0].slug, linkedin: "https://www.linkedin.com/jobs/view/1" };
  const docs = toDocuments({ ...localContent, jobs: [j] }, (img, type) => ({ _type: type, ...img }));
  const of = (t: string) => docs.filter((d) => d._type === t);
  const back = toContent({ home: of("homePage")[0], properties: of("property"), team: of("teamMember"), offers: of("offer"), faqs: of("faq"), infoPages: of("infoPage"), articles: of("article"), jobs: of("job") }, { projectId: "p", dataset: "d" });
  assert.deepEqual(back.jobs, [j]);
});
