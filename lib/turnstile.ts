/**
 * Cloudflare Turnstile, the robot check on the enquiry forms (user, 2026-12-07). Server side: the token the widget gives
 * the browser is checked with Cloudflare before an enquiry is accepted. With no TURNSTILE_SECRET_KEY the check is off and
 * every enquiry passes, so the site works before the client creates the keys (docs: .env.example).
 */
const VERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
/** The action the enquiry widget declares (components/forms/Turnstile.tsx); a token minted for anything else is refused. */
export const TURNSTILE_ACTION = "enquiry";

/** `hostname`: the host the form was served from; Cloudflare's answer must name it, so a token solved on another site fails. */
export async function verifyTurnstile(token: unknown, secret: string | undefined, ip?: string | null, get: typeof fetch = fetch, hostname?: string): Promise<boolean> {
  if (!secret) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const body = new URLSearchParams({ secret, response: token, ...(ip && { remoteip: ip }) });
  try {
    const r = await get(VERIFY, { method: "POST", body, signal: AbortSignal.timeout(10_000) });
    if (!r.ok) return false;
    const data = (await r.json()) as { success?: boolean; action?: string; hostname?: string };
    return data.success === true && data.action === TURNSTILE_ACTION && (!hostname || data.hostname === hostname);
  } catch {
    // Cloudflare unreachable: refuse rather than let robots through; the form then offers phone and WhatsApp
    return false;
  }
}
