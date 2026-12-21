import type { NextRequest } from "next/server";
import { verifyTurnstile } from "@/lib/turnstile";
import { localDate, stayFields, validateEnquiry, type EnquiryData } from "@/lib/enquiry-validation";
import { emptyEventEnquiry, validateEventEnquiry, type EventEnquiryData } from "@/lib/event-enquiry-validation";
import { eventMail, sendMail, stayMail } from "@/lib/enquiry-email";
import { mailDomainOk, pick } from "@/lib/enquiry-input";
import { isMobile, mobileE164 } from "@/lib/phone";
import { getContent } from "@/lib/cms";

/**
 * The enquiry forms post here (lib/enquiry.ts). The trust boundary: the robot check (Cloudflare Turnstile), then only the
 * form's own fields, cleaned of hidden characters (lib/enquiry-input), checked again with the full rules: a real mobile
 * number for its country (lib/phone) and an email domain that takes mail. Field errors go back to the form ("invalid").
 * A good enquiry is emailed as plain text (lib/enquiry-email) and answers "sent"; with no RESEND_API_KEY, "not-connected".
 */
export async function POST(req: NextRequest) {
  const failed = (status: number) => Response.json({ status: "failed" }, { status });
  let body: { kind?: unknown; data?: unknown; token?: unknown };
  try {
    body = await req.json();
  } catch {
    return failed(400);
  }
  // every form field is a string; anything else (a null body, numbers, objects) did not come from our forms
  if (!body || typeof body !== "object" || !body.data || typeof body.data !== "object" || Object.values(body.data).some((v) => typeof v !== "string")) return failed(400);
  if (body.kind !== "stay" && body.kind !== "event") return failed(400);
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  // the check runs only when both keys are set: a secret without the site key means the form shows no widget and sends no
  // token, and refusing then would lose every enquiry (user, 2026-12-21: a lost booking costs more than some spam)
  const secret = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? process.env.TURNSTILE_SECRET_KEY : undefined;
  if (!(await verifyTurnstile(body.token, secret, ip, fetch, req.nextUrl.hostname))) return failed(403);

  const raw = body.data as Record<string, unknown>;
  const event = body.kind === "event";
  const data = event ? (pick(raw, Object.keys(emptyEventEnquiry()) as (keyof EventEnquiryData)[]) as EventEnquiryData) : (pick(raw, stayFields) as EnquiryData);

  // a day's grace on the dates: the guest's "today" may be ahead of the server's
  const today = localDate(-1);
  const errors: Record<string, string | undefined> = event ? validateEventEnquiry(data as EventEnquiryData, today, isMobile) : validateEnquiry(data as EnquiryData, today, isMobile);
  const email = event ? (data as EventEnquiryData).email.trim() : "";
  if (email && !errors.email && !(await mailDomainOk(email))) errors.email = "This email address can't receive mail. Check the part after the @.";
  if (Object.keys(errors).length) return Response.json({ status: "invalid", errors }, { status: 400 });
  // the team gets the number in full international form, ready to call or WhatsApp
  data.mobile = mobileE164(data.mobile) ?? data.mobile;

  const env = { key: process.env.RESEND_API_KEY, from: process.env.ENQUIRY_FROM, to: process.env.ENQUIRY_TO, cc: process.env.ENQUIRY_CC };
  if (!env.key || !env.from) return Response.json({ status: "not-connected" });
  const { properties, eventVenues } = await getContent();
  const names = (slug: string) => (properties.find((p) => p.slug === slug) ?? eventVenues.find((v) => v.slug === slug)?.venueOnly)?.name;
  const mail = event ? eventMail(data as EventEnquiryData, names) : stayMail(data as EnquiryData, names);
  return (await sendMail(mail, env)) ? Response.json({ status: "sent" }) : failed(502);
}
