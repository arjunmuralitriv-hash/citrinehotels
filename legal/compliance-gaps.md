# Compliance gaps: citrine website

5 December 2026. **Draft for review by a qualified lawyer; not legal advice.** India's DPDP Rules are being brought into force in phases: verify current dates and requirements before publishing.

| # | Gap | Severity | Suggested fix | Owner |
|---|---|---|---|---|
| G-01 | Google Maps loads by default, before any choice. EU law (ePrivacy/GDPR) expects prior opt-in for third-party cookies, and Torres de Selma attracts EU visitors. Kept on by default because the user asked for the map to always show (2026-12-02). | High for EU visitors | Default `maps` to off (`lib/consent.ts`) and show the listing link until the visitor opts in, at least for EU visitors; or a first-visit consent prompt. | User decision, then frontend-engineer |
| G-02 | YouTube poster images load from `i.ytimg.com` on page view (IP to Google) with no switch. | Low | Serve posters from the site (download at build) or put them under the Google switch. | frontend-engineer |
| G-03 | Every `[[…]]` on the legal pages: registered office, grievance officer, retention periods, enquiry service, hosting region, transfer safeguards, legal basis for logs, liability wording, courts. | High (pages are drafts until filled) | Client and counsel supply; then set `legalMeta.draft` to false in `data/legal.ts`. | Client, lawyer |
| G-04 | The enquiry forms are not connected (`lib/enquiry.ts`), so nothing is stored yet; when connected, the policy's retention and sharing must match the chosen service. | Medium | Connect with server-side validation; record a notice version with each enquiry; set retention in the receiving system. | backend-engineer |
| G-05 | Consent is recorded only in the visitor's browser (`citrine-consent`, with time and version). | Low (no consent-based processing beyond the map) | If consent ever covers marketing, record it server-side with version and timestamp. | backend-engineer |
| G-06 | No process yet for rights requests, grievances and breaches (response times, who answers, Board and authority notification). | Medium | A short runbook and a monitored privacy mailbox. | Client |
| G-07 | No booking and cancellation terms on the site; Terms of Use refer to the terms given with each confirmation. Cancellation is already a gap per property (e.g. W-19). | Medium | Client supplies booking and cancellation terms; publish as their own page if they are the same for every place. | Client |
| G-08 | Associated properties (Lotus Desaru, Torres de Selma, Amritha Heritage) may act as separate controllers for guests' data; the role must not be described on the site (CLAUDE.md "Role lines"), so the policy says only that enquiries are shared with the place. | Medium | Counsel to confirm the data-sharing arrangement with each. | Lawyer, client |
| G-09 | Malaysia PDPA notice may be expected in Bahasa Malaysia as well as English for Lotus Desaru enquiries. | Low | Counsel to advise. | Lawyer |
