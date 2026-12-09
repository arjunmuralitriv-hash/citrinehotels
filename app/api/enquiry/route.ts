import type { NextRequest } from "next/server";
import { verifyTurnstile } from "@/lib/turnstile";
import { localDate, validateEnquiry, type EnquiryData } from "@/lib/enquiry-validation";
import { validateEventEnquiry, type EventEnquiryData } from "@/lib/event-enquiry-validation";
import { eventMail, sendMail, stayMail } from "@/lib/enquiry-email";
import { getContent } from "@/lib/cms";

/**
 * The enquiry forms post here (lib/enquiry.ts). The trust boundary: the robot check (Cloudflare Turnstile) and the form's
 * own validation run again on the server. A good enquiry is emailed to the reservations team and the COO (lib/enquiry-email)
 * and answers "sent"; with no RESEND_API_KEY it answers "not-connected", and if the email fails, "failed".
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
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!(await verifyTurnstile(body.token, process.env.TURNSTILE_SECRET_KEY, ip))) return failed(403);

  // a day's grace on the dates: the guest's "today" may be ahead of the server's
  const today = localDate(-1);
  try {
    const errors =
      body.kind === "event" ? validateEventEnquiry(body.data as EventEnquiryData, today) : body.kind === "stay" ? validateEnquiry(body.data as EnquiryData, today) : { kind: "unknown" };
    if (Object.keys(errors).length) return failed(400);
  } catch {
    return failed(400);
  }

  const env = { key: process.env.RESEND_API_KEY, from: process.env.ENQUIRY_FROM, to: process.env.ENQUIRY_TO };
  if (!env.key || !env.from) return Response.json({ status: "not-connected" });
  const { properties, eventVenues } = await getContent();
  const names = (slug: string) => (properties.find((p) => p.slug === slug) ?? eventVenues.find((v) => v.slug === slug)?.venueOnly)?.name;
  const mail = body.kind === "event" ? eventMail(body.data as EventEnquiryData, names) : stayMail(body.data as EnquiryData, names);
  return (await sendMail(mail, env)) ? Response.json({ status: "sent" }) : failed(502);
}
