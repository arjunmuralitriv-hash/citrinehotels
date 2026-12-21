import { contact } from "../config/contact.ts";

/**
 * Open positions on /careers (user, 2026-12-08: the CMS feeds the open jobs, each with a deadline for applying; LinkedIn
 * may be linked). Editors add them as "Job opening" documents; none are listed here, so none are invented. A job shows
 * while it is live and its deadline has not passed (the deadline day itself included). No pay is stated (docs/site-rules.md: no
 * prices outside offers).
 */
export type Job = {
  id: string;
  title: string;
  /** e.g. Front office, Kitchen, Sales, Events. */
  department: string;
  type: "Full-time" | "Part-time" | "Internship" | "Seasonal" | "Contract";
  /** The place the job is at (a property slug); empty for the central team. */
  property?: string;
  /** Where it is when no place is set, e.g. Thiruvananthapuram. */
  city?: string;
  /** For a job with no place set; a place's own country is used otherwise. */
  country?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  /** ISO dates (yyyy-mm-dd). Applications close at the end of the deadline day. */
  posted: string;
  deadline: string;
  /** The job's LinkedIn post, if there is one. */
  linkedin?: string;
  /** Applications go here; the main inbox otherwise. */
  applyEmail?: string;
  live: boolean;
};

export const jobs: Job[] = [];

/** Today as yyyy-mm-dd in India, where applications are read (ISO dates compare as strings). */
export const todayIso = (now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);

/** The jobs to show: live, deadline not passed, soonest deadline first. */
export const openJobs = (list: Job[], today = todayIso()) => list.filter((j) => j.live && j.deadline >= today).sort((a, b) => a.deadline.localeCompare(b.deadline));

/** "31 December 2026". */
export const longDate = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

export const applyHref = (j: Job) => `mailto:${j.applyEmail ?? contact.email}?subject=${encodeURIComponent(`Application: ${j.title}`)}`;
