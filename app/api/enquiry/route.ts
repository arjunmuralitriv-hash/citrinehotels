import type { NextRequest } from "next/server";
import { verifyTurnstile } from "@/lib/turnstile";
import { localDate, validateEnquiry, type EnquiryData } from "@/lib/enquiry-validation";
import { validateEventEnquiry, type EventEnquiryData } from "@/lib/event-enquiry-validation";

/**
 * The enquiry forms post here (lib/enquiry.ts). The trust boundary: the robot check (Cloudflare Turnstile) and the form's
 * own validation run again on the server. Nothing is forwarded yet, so a good enquiry answers "not-connected"; to connect
 * it, send it on (email to reservations, or a CRM) where marked and answer "sent".
 */
export async function POST(req: NextRequest) {
  const failed = (status: number) => Response.json({ status: "failed" }, { status });
  let body: { kind?: unknown; data?: unknown; token?: unknown };
  try {
    body = await req.json();
  } catch {
    return failed(400);
  }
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

  // forward the enquiry here, then: return Response.json({ status: "sent" });
  return Response.json({ status: "not-connected" });
}
