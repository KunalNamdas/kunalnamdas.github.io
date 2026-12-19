# Zenforce: launch checklist

What must be done before, on and after launch day for the new gozenforce.com.
Tick each box as it is done. Items marked **(blocking)** must be finished before DNS points at the new site.

---

## 1. Before launch: real business data (blocking)

The site never shows invented facts. Every field below is empty in `src/config/site.ts` and its section stays hidden until it is filled. Fill only what is true and can be shown on request.

- [ ] **(blocking) NAP:** legal entity name, full Pune office address, phone, and opening hours (`legalName`, `address`, `phone`, `hours.schedule`). These feed the footer, contact page, Pune page, LocalBusiness schema and Google Business Profile, so they must be **identical everywhere**.
- [ ] **(blocking) Inboxes:** a domain email (not Gmail) for `email.general`, plus `security@`, `privacy@` and `careers@` if they exist. security.txt uses the security inbox.
- [ ] **(blocking) Grievance officer** (name and email) for the Privacy Policy, as the DPDP Act requires (`legal.grievanceOfficer`).
- [ ] **(blocking) Legal review** of `/privacy`, `/terms`, `/cookies`, `/disclaimer` and `/responsible-disclosure` by a lawyer. Update `legal.lastUpdated` afterwards.
- [ ] Confirm in writing each promise the pages make, or edit the text: named testers, peer review of every report, encrypted report delivery, acknowledging disclosures within 3 business days (`disclosure.acknowledgeBusinessDays`), GST invoicing, and data retention days (`trust.evidenceRetentionDays`, `trust.reportRetentionDays`).
- [ ] Optional, only if real: GSTIN and CIN, founding year, WhatsApp number, social profile URLs, team members with their certifications (OSCP, CEH and so on), company certifications or empanelments, client logos (with written permission), testimonials (with written permission), stats, published prices, a PGP key URL, job openings.
- [ ] Estimator figures: check the day ranges in the VAPT cost estimator against real past engagements.
- [ ] The old Bybit field-note URL, if it differed from `/resources/field-notes/bybit-hack-safe-wallet-supply-chain`. If so, add a 301 in `src/lib/redirects.ts`.

## 2. Before launch: environment and services (blocking)

Set these in the hosting dashboard. `.env.example` documents each one.

- [ ] **(blocking)** `SITE_ENV=production` and `NEXT_PUBLIC_SITE_URL=https://gozenforce.com`. Any other value makes robots.txt disallow everything.
- [ ] **(blocking) Lead delivery, at least one channel.** Without one, every form returns a "not configured" error.
  - Email: `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`, plus either `RESEND_API_KEY` (verify the sending domain in Resend: SPF, DKIM) or `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS`.
  - Webhook (CRM, Slack, Zapier): `LEAD_WEBHOOK_URL` and `LEAD_WEBHOOK_SECRET`. The receiver should verify the `X-Zenforce-Signature` HMAC.
- [ ] **(blocking) Rate limiting:** `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. The in-memory fallback does not work across serverless instances.
- [ ] Spam protection (recommended): `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. Set both or neither.
- [ ] Analytics: `NEXT_PUBLIC_GTM_ID` **or** `NEXT_PUBLIC_GA4_ID` (GTM wins if both are set). It loads only after cookie consent, and with neither set no cookie banner is shown.
- [ ] Booking: `NEXT_PUBLIC_CAL_LINK` for the Cal.com embed on /contact and /thank-you.
- [ ] Production build passes: `npm run build` (zero TypeScript and ESLint errors).

## 3. Launch day

- [ ] Deploy, then test on the preview URL before switching DNS:
  - [ ] Submit each form once (short form, 4-step quote form, enquiry, estimator, gated download), and confirm the email or webhook arrives and /thank-you loads.
  - [ ] Download the sample report PDF through the gated form.
  - [ ] With the cookie banner accepted, a `generate_lead` event fires in GTM or GA4 DebugView after a form submission.
- [ ] Point DNS at the new site. Keep the old host live for 48 hours in case of a rollback.
- [ ] Force HTTPS and a single host. Choose `gozenforce.com` or `www`, and 301 the other one to it (canonicals use `https://gozenforce.com`).
- [ ] Check old URLs: every path from the old site returns 200. They were all preserved, and trailing-slash variants 308 to the canonical URL. Export the full list of indexed URLs from Google Search Console ("Pages" report), test each one, and add a 301 in `src/lib/redirects.ts` for anything that 404s.
- [ ] `https://gozenforce.com/.well-known/security.txt` loads and shows the right contact. Renew it before the `Expires` date (each build sets it 180 days ahead).
- [ ] Security headers: test on securityheaders.com and Mozilla Observatory. **Expected grade: A, not A+,** because `script-src` allows `'unsafe-inline'`. Next.js puts its page data in inline scripts, and the only strict alternative (per-request nonces) makes every page render on the server instead of being served static from the CDN. This is a deliberate trade-off, documented in `src/lib/security-headers.ts`. Switch to nonces later only if an A+ grade matters more than speed.
- [ ] Run PageSpeed Insights (mobile) on `/`, `/cybersecurity/penetration-testing/web-application`, `/locations/pune` and `/blog/what-is-vapt` against the live URL, and record the scores. Target: Performance ≥ 90, Accessibility ≥ 95, Best Practices 100, SEO 100.

## 4. Post-launch: search engines (week 1)

### Google Search Console
- [ ] Add a **Domain property** for `gozenforce.com` (DNS TXT verification).
- [ ] Submit `https://gozenforce.com/sitemap.xml`. It is an index of 6 child sitemaps (pages, services, compliance, locations, blog, case studies) with 125 URLs.
- [ ] URL Inspection, then "Request indexing" for the home page, the 4 money pages (`/cybersecurity/vapt`, `/cybersecurity/penetration-testing`, `/locations/pune`, `/contact`) and the 12 blog posts.
- [ ] After 7 days, check Pages (indexed vs excluded), Core Web Vitals, Enhancements (Breadcrumbs, FAQ, Organization) and Manual actions.
- [ ] Watch the "Not found (404)" report for 4 weeks and 301 anything legitimate.

### Bing Webmaster Tools
- [ ] Sign in with Google and **Import from Google Search Console** (this copies the verification and sitemaps). This also covers Yahoo, DuckDuckGo and ChatGPT search, which use Bing's index.
- [ ] Turn on IndexNow if the hosting platform supports it.

## 5. Post-launch: GA4 conversions (week 1)

The site sends these events through GTM or GA4 (only after consent): `generate_lead`, `form_start`, `form_step`, `form_submit`, `form_error`, `report_download`, `cta_click`, `phone_click`, `email_click`, `whatsapp_click`, `calendar_open`, `calendar_booked`, `exit_intent_shown`, `exit_intent_dismissed`, `share`, `search_404`.

- [ ] In GA4 → Admin → Events, mark as **key events (conversions)**: `generate_lead` (primary), `calendar_booked`, `report_download`, `phone_click` and `whatsapp_click`.
- [ ] GTM: create a GA4 Event tag for each `data-event` push, and trigger GA4 page views on `virtual_page_view` (client-side navigation).
- [ ] Set GA4 data retention to 14 months, and filter out internal traffic (office IP).
- [ ] Link GA4 to Search Console. Link Google Ads too if you plan to run ads.
- [ ] Build an Exploration funnel: `form_start` → `form_step` → `generate_lead`, broken down by `form` (short, quote, estimator, enquiry, download).

## 6. Post-launch: local SEO for Pune (weeks 1–4)

### Google Business Profile
- [ ] Create or claim the profile with the **exact** NAP from `site.ts`. Primary category: "Computer security service". Secondary categories, where they apply: "Information technology consultant", "Software company".
- [ ] Complete it fully: description (no keyword stuffing), service list matching the site's services, opening hours, website link to `https://gozenforce.com/locations/pune`, and real photos of the office and team (no stock photos).
- [ ] Complete verification (postcard, video or phone).
- [ ] Add the profile URL to `googleBusinessProfile` in `site.ts`. The Pune page and schema will then link to it.
- [ ] Post an update every 2 weeks (a new blog post, a field note, a checklist).

### Citations (same NAP everywhere, character for character)
- [ ] Bing Places (import from Google Business Profile) and Apple Business Connect.
- [ ] India directories: Justdial, Sulekha, IndiaMART, TradeIndia.
- [ ] B2B listings: Clutch, GoodFirms, LinkedIn company page, Crunchbase.
- [ ] Keep a spreadsheet of every listing (URL, login, date, NAP used). When the address or phone changes, update them all.

### Review requests
- [ ] After each engagement closes (once the retest has passed), send the client contact one short email with a direct Google review link, and Clutch if relevant.
- [ ] Never offer incentives, never write reviews for clients, and never review yourself. Google removes these, and they breach its policy.
- [ ] Reply to every review within 48 hours. Never confirm in a public reply that someone is a client unless they said so themselves.
- [ ] Add reviews to `site.reviews` only with the reviewer's permission. Review schema is shown only when real data exists.

## 7. Post-launch: backlink plan (months 1–6)

Aim for relevance over volume, and never buy links.

1. **Linkable assets already on the site:** the VAPT cost estimator, the framework finder, the sample VAPT report, the security checklists and the field notes. Pitch them where people ask "how much does a pentest cost" or "which framework do we need".
2. **Pune and Indian security community:** talk or sponsor at local chapters and meetups (for example null Pune and the OWASP Pune chapter). Speaker pages and event recaps link back.
3. **Startup ecosystem:** Pune incubators and accelerators, and SaaS founder communities. Offer a security talk or office hours, and get listed as a security partner on their resources pages.
4. **Partners:** IT services firms, cloud MSPs and CA or audit firms from the `/partners` program. Ask for a listing on their partner page.
5. **Digital PR and expert quotes:** answer journalist requests on security and compliance (DPDP Act, CERT-In, SEBI CSCRF) using the field notes as proof of expertise.
6. **Guest posts:** 1 a month on relevant fintech, SaaS and DevOps blogs, linking to the matching deep page (not the home page).
7. **Unlinked mentions:** each month, search for "Zenforce" mentions that don't link, and ask for a link.
8. **Track it:** referring domains in Search Console (Links report) each month, and keep a sheet of outreach and results.

Content cadence for links and rankings: follow `CONTENT_CALENDAR.md` (20 drafted outlines) and `SEO_KEYWORD_MAP.md`.

## 8. Ongoing (monthly)

- [ ] Search Console: queries, CTR, pages losing clicks. Refresh posts older than 12 months.
- [ ] `npm audit` and dependency updates. Redeploy, which also refreshes the security.txt expiry.
- [ ] Re-run PageSpeed Insights on the 4 key pages after any large design change.
- [ ] Check that forms still deliver: send a test enquiry each month.
- [ ] Update `legal.lastUpdated` whenever a policy changes.
