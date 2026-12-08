# Nuclei security audit, 2026-12-09

Target: `https://citrinehotels.vercel.app` (production, Next.js 16 on Vercel). This host only: no other domains, no Sanity, Google or YouTube services. Nuclei v3.11.1 (official Windows build, SHA-256 checked against the release checksums), templates v10.5.4.

**Result in one line:** nuclei found nothing above `info`, and every HTTP match was a false positive taken from Vercel's challenge page. Vercel's firewall challenged the scanner on all three HTTP runs, the last two even with a bypass rule for the scanning IP in place. About 97 % of the recorded responses were the challenge page, so nuclei saw little of the real site. Treat the HTTP part as **mostly blocked, not as a clean bill of health**. The TLS scan and a by-hand review of the code found no real vulnerabilities. One small hardening fix was made.

## Commands

HTTP + SSL, non-destructive (stopped, see below):

```
nuclei -u https://citrinehotels.vercel.app -type http,ssl \
  -etags dos,fuzz,fuzzing,intrusive,bruteforce,brute-force,default-login,osint,headless,oast \
  -ni -duc -rl 10 -c 5 -timeout 10 -retries 1 -jsonl -o nuclei-results.jsonl
```

Run 2, HTTP after the user added a Vercel firewall bypass for the scanning IP (completed): the same flags with `-type http`, 9,433 templates, 17,101 requests in 24 min.

Run 3, focused and slower, every response stored (completed). Two passes with the same exclusions at `-rl 4 -c 2 -sresp`:

- `-t http/exposures -t http/misconfiguration -t http/technologies`: 2,853 templates, 5,451 requests
- `-tags nextjs,next-js,vercel,sanity,nodejs,cors,cache,headers,ssrf,redirect,xss,lfi`: 2,344 templates, 5,854 requests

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

Once the scan started, every request (from nuclei and from plain `curl`) got `403` with `X-Vercel-Mitigated: challenge` and Vercel's JavaScript challenge page. The first two `curl` checks before that got `200`. Vercel's bot and attack protection noticed the scanning and challenged the IP. That is a **positive result** (the platform firewall reacts to automated scanning), but it also means nuclei could not see the real responses. The run was stopped with 0 matches instead of sending about 10,000 templates at a challenge page. Getting past the challenge is not something this audit does; it has to be allowed on Vercel's side.

**Run 2 (bypass rule in place).** It started clean (`200`), but the challenge was back by 00:45 at the latest, about 15 minutes in. All 11 matches (10 × `http-missing-security-headers`, 1 × `tech-detect: astro`) came from the "Vercel Security Checkpoint" page, which is a 403 built with Astro. The site's own pages send HSTS, CSP, `nosniff`, Referrer-Policy and Permissions-Policy, and they are Next.js. **All 11 are false positives.**

**Run 3 (stored responses).** 3,719 response files were stored, and 3,683 of them (99 %) were the challenge page. Of 9,510 recorded status lines, 9,181 were `403`. The rest were `400` (Vercel refusing malformed paths such as `\..\..\Windows\win.ini`, before the app), `404`, `405` and `308`, plus three `200`s (two for `GET /`, one for `POST /mcp`). The 21 matches were the same header and Astro false positives, again from challenge pages. A bypass rule by IP evidently doesn't exempt traffic that Vercel's managed attack/bot rules flag by its pattern (probe paths such as `/.env`), so a full nuclei pass against this deployment isn't possible as it is set up today.

Seen in passing: `POST` to an unknown page (e.g. `/mcp`) answers `200` with the prerendered not-found page (`X-Matched-Path: /_not-found`), while `GET` correctly answers `404` (`proxy.ts:105`'s rewrite status is not kept for POST). Harmless (a static page, no data, no action), but it can make scanners report a false "exposed endpoint".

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

- Most of the HTTP templates, here, because Vercel's firewall answered about 97 % of the requests with its challenge page even with a bypass rule (above). The firewall itself is a real layer of protection, but templates that never reached the app prove nothing about the app.
- Authenticated areas: the Sanity Studio's permissions and roles live in Sanity's project settings, not on this host.
- Webhook signature cryptography and replay. Nuclei can't produce valid signatures; the code uses `next-sanity`'s HMAC check.
- Business logic: enquiry abuse rates, Turnstile configuration, email content.
- Client-side issues such as DOM XSS in React components, and dependency CVEs (use `npm audit`).
- Vercel project settings (env vars, deployment protection, firewall rules) and Sanity CORS origins and tokens.

## Re-running the HTTP scan

An IP bypass rule was tried (run 2 and run 3) and was not enough. To get a full pass, either:

1. Scan a local production build (`npm run build && npm start`, then `nuclei -u http://localhost:3000 …`). This tests the app itself, without Vercel's firewall. Or:
2. In the Vercel dashboard, briefly turn off Attack Challenge Mode and the managed bot/attack rulesets, run the scan, and turn them back on straight away. Only the account owner should do this. It leaves the production site exposed while the scan runs.

Remove the temporary IP bypass rule added for runs 2 and 3.
