import { resolve4, resolve6, resolveMx } from "node:dns/promises";

/**
 * Server-side clean-up of what a guest typed (app/api/enquiry/route.ts). Nothing here runs a query (there is no
 * database: an enquiry becomes a plain-text email), so the job is to keep text plain: only the form's own keys, no
 * control characters, and none of the invisible ones (zero-width, bidirectional overrides) that can hide text from the
 * person reading the email or from a tool that reads it for them.
 */
const HIDDEN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁠-⁤⁦-⁩﻿]/g;
export const clean = (v: string) => v.replace(HIDDEN, "");

/** Only the listed keys, each cleaned; anything else the request carried is dropped. */
export function pick<K extends string>(data: Record<string, unknown>, keys: readonly K[]): Record<K, string> {
  return Object.fromEntries(keys.map((k) => [k, typeof data[k] === "string" ? clean(data[k] as string) : ""])) as Record<K, string>;
}

type Dns = { mx: typeof resolveMx; a: typeof resolve4; aaaa: typeof resolve6 };
const dns: Dns = { mx: resolveMx, a: resolve4, aaaa: resolve6 };
const gone = (e: unknown) => ["ENOTFOUND", "ENODATA"].includes((e as { code?: string })?.code ?? "");

/**
 * Can the email's domain receive mail? false only when DNS says the domain has no mail server and no address;
 * a slow or failing lookup counts as yes, so a DNS hiccup never blocks a real guest.
 */
export async function mailDomainOk(email: string, d: Dns = dns, ms = 3000): Promise<boolean> {
  const domain = email.split("@").pop()!.toLowerCase();
  const timeout = new Promise<"timeout">((r) => setTimeout(() => r("timeout"), ms));
  const look = async () => {
    try {
      if ((await d.mx(domain)).length) return true;
    } catch (e) {
      if (!gone(e)) return true;
    }
    for (const f of [d.a, d.aaaa]) {
      try {
        if ((await f(domain)).length) return true;
      } catch (e) {
        if (!gone(e)) return true;
      }
    }
    return false;
  };
  return (await Promise.race([look(), timeout])) !== false;
}
