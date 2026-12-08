# Nuclei security audit, 2026-12-09

Target: `https://citrinehotels.vercel.app` (production, Next.js 16 on Vercel). This host only: no other domains, no Sanity, Google or YouTube services. Nuclei v3.11.1 (official Windows build, SHA-256 checked against the release checksums), templates v10.5.4.

**Result in one line:** nuclei found nothing above `info`. But Vercel's firewall started challenging the scanner within seconds, so the HTTP templates mostly saw Vercel's challenge page instead of the site. The HTTP part of the scan is **inconclusive**, and should be run again from an allowed IP (see "Re-running"). The TLS scan and a by-hand review of the code found no real vulnerabilities. One small hardening fix was made.

## Commands

HTTP + SSL, non-destructive (stopped, see below):

```
nuclei -u https://citrinehotels.vercel.app -type http,ssl \
  -etags dos,fuzz,fuzzing,intrusive,bruteforce,brute-force,default-login,osint,headless,oast \
  -ni -duc -rl 10 -c 5 -timeout 10 -retries 1 -jsonl -o nuclei-results.jsonl
```

TLS only (completed):

```
nuclei -u citrinehotels.vercel.app:443 -type ssl -ni -duc -rl 10 -c 5 -timeout 10 -jsonl -o nuclei-ssl.jsonl
```

`-ni` turns off interactsh/OAST, so no requests go to third-party callback servers. `-duc` turns off the update check. The scan sent nothing to ProjectDiscovery Cloud.

## Template counts

| Set | Templates |
| --- | ---: |
| All installed | 14,213 |
| HTTP + SSL | 12,495 |
| After tag exclusions (run set) | 9,949 |
| SSL only | 42 |

## What happened to the HTTP scan

Once the scan started, every request (from nuclei and from plain `curl`) got `403` with `X-Vercel-Mitigated: challenge` and Vercel's JavaScript challenge page. The first two `curl` checks before that got `200`. Vercel's bot and attack protection noticed the scanning and challenged the IP. That is a **positive result** (the platform firewall reacts to automated scanning), but it also means nuclei could not see the real responses. The run was stopped with 0 matches instead of sending about 10,000 templates at a challenge page. Getting past the challenge is not something this audit does; it has to be allowed on Vercel's side (see below).

## Confirmed findings

None at Medium or above.

Hardening fixed in this change (Low):

| Severity | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Low | An unsigned POST to `/api/revalidate` whose body or signature header fails to parse got the parser's own error text back | `app/api/revalidate/route.ts:22` returned `err.message` before any signature was verified | Now returns a fixed `"Bad request"`. Signed webhooks are unchanged. |

## TLS results (all info, all Vercel platform)

| Template | Result | Verdict |
| --- | --- | --- |
| `ssl-issuer` | Google Trust Services | Platform, fine |
| `ssl-dns-names`, `wildcard-tls` | `*.vercel.app` wildcard certificate | Platform noise: it's Vercel's shared certificate on `*.vercel.app`. Goes away once the custom domain (citrinehotels.com) is attached and gets its own certificate. |
| `tls-version` | TLS 1.2 and TLS 1.3 | Fine. No SSLv3, TLS 1.0 or 1.1, weak ciphers, expired or self-signed certificate (those templates ran and did not match). |

## Dismissed or by-design (checked against the code)

| Item | Where | Why dismissed |
| --- | --- | --- |
| `Access-Control-Allow-Origin: *` on pages and `/studio` | Added by Vercel, not by the repo (no `Access-Control` anywhere in `next.config.ts`, `proxy.ts` or `app/api`) | Public, cookie-less content; the Studio signs in to Sanity's own hosts with a token, not with cookies on this origin. The API routes don't send it. |
| CSP allows `'unsafe-inline'` scripts | `next.config.ts:11-16` | Known, documented shortcut: nonces need per-request rendering, which partial prerendering rules out. Everything else in the CSP is strict (`object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, a short list of allowed hosts). Revisit when Next's SRI is stable. |
| `/studio` has a framing-only CSP | `next.config.ts:41` | By design: the Studio loads Sanity's app and hosts. Framing is blocked; sign-in is handled by Sanity (project `qxy2gjkc`). |
| HSTS without `preload` | `next.config.ts:33` | Correct for a `*.vercel.app` host; add `preload` only on the final custom domain, if wanted. |
| No `X-Frame-Options` | — | `frame-ancestors 'none'` in the CSP covers it in every current browser. |
| `/api/revalidate` | `app/api/revalidate/route.ts` | 500 when the secret is unset, 401 on a bad signature (`parseBody` HMAC check from `next-sanity/webhook`). Not probed beyond one unsigned POST. |
| `/api/enquiry` | `app/api/enquiry/route.ts` | Turnstile is checked on the server (`lib/turnstile.ts`) and fails closed if Cloudflare is unreachable. The input is validated again on the server. Mail is plain text to fixed recipients from env (no open relay). |
| Google Places key | `lib/google-reviews.ts` | Read from the environment on the server only; no `NEXT_PUBLIC_` copy. |
| Secrets in git | `.gitignore` | `.env*` ignored except `.env.example`; no env, key or certificate file is tracked. |

**To check (not a code defect):** `lib/turnstile.ts:9` lets every enquiry through when `TURNSTILE_SECRET_KEY` is unset. This is by design, so the site works before the client creates the keys. Make sure the variable is set in Vercel production, or the enquiry endpoint can be scripted to send email to the reservations inbox. This audit couldn't read Vercel's env (the repo isn't linked to the Vercel CLI).

## What nuclei can't cover

- The HTTP template run, this time, because of the firewall challenge (above).
- Authenticated areas: the Sanity Studio's permissions and roles live in Sanity's project settings, not on this host.
- Webhook signature cryptography and replay. Nuclei can't produce valid signatures; the code uses `next-sanity`'s HMAC check.
- Business logic: enquiry abuse rates, Turnstile configuration, email content.
- Client-side issues such as DOM XSS in React components, and dependency CVEs (use `npm audit`).
- Vercel project settings (env vars, deployment protection, firewall rules) and Sanity CORS origins and tokens.

## Re-running the HTTP scan

1. In the Vercel dashboard, open Project → Firewall and add a temporary **bypass** rule for your own public IP. Or briefly turn off Attack Challenge Mode or bot protection. This is a change only the account owner should make.
2. Run the first command above again from that IP.
3. Remove the bypass rule afterwards.
