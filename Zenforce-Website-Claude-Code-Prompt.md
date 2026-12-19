# ZENFORCE — Master Build Prompt for Claude Code

> **How to use:** Put this file in an empty project folder as `ZENFORCE_PROMPT.md`.
> Open Claude Code in that folder and paste **PROMPT 0** (bottom of this file). After that, paste
> **PHASE 1 → PHASE 8** one at a time and review the site in the browser after each phase.
> Fill in everything in `[SQUARE BRACKETS]` inside `src/config/site.ts` once Phase 1 creates it.

---

## 1. ROLE & MISSION

You are a senior full-stack engineer, a cybersecurity UI/motion designer, a technical SEO specialist
and a B2B cybersecurity copywriter, all in one. You are rebuilding **Zenforce** (live domain: **https://gozenforce.com**),
an offensive-security and compliance company headquartered in **Pune, Maharashtra, India**.

The website has ONE business goal: **generate qualified leads** (quote requests, consultation bookings,
sample-report downloads) from organic Google search. In priority order, it must:

1. **Rank on Google** for VAPT / penetration testing / compliance keywords. Pune comes first, then all of India, then the UAE, USA, Australia, UK and Singapore.
2. **Look premium and memorable.** The theme is red and black, with cinematic but fast animations, so a visitor is impressed in the first 3 seconds.
3. **Convert.** Every page must have a clear next step toward contacting Zenforce.
4. **Be fast and secure.** It is a security company's site, so it must itself score A+ on security headers.

---

## 2. CURRENT SITE: WHAT EXISTS TODAY (keep what works)

The current gozenforce.com was analysed. Facts:

- Tagline: **"Offensive security. Practical compliance."** Hero line: *"Built for trust. Tested against real attacks."* Keep both, since they are good.
- Nav today: Cybersecurity, Compliance, Industries, Solutions, Resources, Pricing, "Let's talk".
- Existing URL structure (**PRESERVE THESE EXACT PATHS** so already-indexed pages keep their ranking; add 301 redirects for anything renamed):
  - `/cybersecurity`, `/cybersecurity/vapt`, `/cybersecurity/penetration-testing`,
    `/cybersecurity/penetration-testing/web-application`, `/cybersecurity/penetration-testing/api`,
    `/cybersecurity/penetration-testing/mobile-application`, `/cybersecurity/penetration-testing/network`,
    `/cybersecurity/penetration-testing/cloud`, `/cybersecurity/vulnerability-assessment`,
    `/cybersecurity/cloud-security-assessment`, `/cybersecurity/virtual-ciso`
  - `/compliance`, `/compliance/iso-27001`, `/compliance/soc-2`, `/compliance/dpdp-act`, `/compliance/cert-in`,
    `/compliance/sebi-cscrf`, `/compliance/rbi`, `/compliance/pci-dss`, `/compliance/gap-assessment`
  - `/industries/{fintech,banking-nbfc,saas,healthcare,stockbrokers-amcs,e-commerce}`
  - `/solutions/{pre-launch-security,customer-security-review,compliance-readiness,cloud-security,security-leadership,payment-security}`
  - `/resources`, `/resources/sample-security-report`, `/resources/security-checklists`, `/tools/framework-finder`
  - `/company/about`, `/company/methodology`, `/company/trust`, `/pricing`, `/contact`, `/in`, `/privacy`, `/cookies`, `/terms`, `/sitemap`
- Good existing ideas to keep and upgrade: the 7-step workflow (**Understand → Scope → Test → Explain → Fix → Retest → Evidence**),
  the interactive authentication-vs-authorization demo, the phishing simulation story, the attack-pathway graphic
  (Laptop → Session → Connected apps → Business data), the "Field Notes" breach analysis (Bybit, Feb 2025), the sample finding (proof → fix → retest),
  and the honest line that *a pentest alone does not make you compliant*.
- Weaknesses to fix: no phone, no office address, no stats, no client logos, no certifications shown, no blog, a Gmail address
  (`gozenforce@gmail.com`), no location pages, no AI/LLM pentesting page, and no SOC 1 / HIPAA / GDPR pages.

## 3. REFERENCE SITES (study the structure; never copy text, images or logos)

Use WebFetch to study these two sites for **structure, section ideas, motion feel and conversion patterns**. Write 100% original copy.

**securityboat.net**: take:
- Short, punchy section headlines (e.g. a "Built for regulated India, ready for the world" style of positioning)
- A logo strip directly under the hero, then proof (stats + testimonial + case-study teaser) before the final CTA
- Realistic **product-style UI mockups** (dashboards, finding cards, ticket sync panels) instead of generic stock art
- Pulsing "● LIVE" badges, count-up stats, a typed/streamed AI-assistant demo
- A footer certification badge row and a mega-menu grouped by Platform / Solutions / Compliance / Company
- Avoid its mistakes: inconsistent numbers (11 vs 10 vs 13 modules) and a title tag that doesn't match the H1

**nuagesec.com**: take:
- Radar-sweep hero graphic, per-service SVG icon grid, a "drag to rotate" interactive 3D element, looping logo marquee
- A stats bar (vulnerabilities found, assessments delivered, etc.), a "Why choose us" section, a certifications row (OSCP, OSWE, CISSP, CEH…)
- Case studies including **LLM penetration testing**, a healthcare API data exposure and external network testing
- Resources: Case studies, Blog, Checklists, Sample reports, Guides, **Locations**
- WhatsApp + phone + email in the footer, and multiple office locations listed
- Avoid its mistakes: generic image alt text ("New Client") and duplicated case-study markup

---

## 4. TECH STACK (mandatory)

- **Next.js (latest stable, App Router) + React + TypeScript (strict)**, running on Node.js. Use Server Components by default and Client Components only for interactive or animated parts.
- **Tailwind CSS** + CSS variables for theme tokens. Use `clsx` + `tailwind-merge`. Build a small in-house component library (no heavy UI kits).
- **Animation:** `motion` (Framer Motion) for component/UI motion; **GSAP + ScrollTrigger** (+ SplitText) for scroll storytelling;
  **Lenis** for smooth scroll; **React Three Fiber + drei** for the 3D hero (lazy-loaded, desktop-first, with a static SVG fallback on mobile/low-power).
- **Content:** MDX for blog posts, case studies and guides (`/content/**`), with typed frontmatter (use `zod`). Services/compliance/locations come from typed data files so pages are generated, but each one has unique copy.
- **Forms:** React Hook Form + zod; a Next.js Route Handler / Server Action sends email (Resend or Nodemailer via SMTP, configured through env vars),
  with a honeypot field, rate limiting per IP, and server-side validation. Optional: push leads to a Google Sheet / CRM webhook (`LEAD_WEBHOOK_URL`).
- **Analytics:** GA4 + Google Tag Manager via `@next/third-parties`, loaded after consent. Track events: `cta_click`, `form_start`, `form_submit`, `report_download`, `whatsapp_click`, `phone_click`, `calendar_open`.
- **Images:** `next/image` only, AVIF/WebP, explicit sizes, descriptive alt text. **OG images are generated with `next/og`** per page (red/black brand template).
- **Fonts:** `next/font` (self-hosted, `display: swap`). Headings: *Space Grotesk* or *Sora* (bold, techy). Body: *Inter*. Code/terminal: *JetBrains Mono*.
- **Hosting target:** Vercel (or any Node host). Static generation (SSG/ISR) for every marketing page.
- Lint/format: ESLint + Prettier. Lighthouse CI config included.

---

## 5. BRAND IDENTITY (you create it)

### 5.1 Logo: design it yourself as hand-coded SVG
- Concept: a geometric **shield fused with a "Z"**, where the Z's diagonal reads as a strike/slash cutting through the shield (offense + protection),
  or a Z formed by two interlocking brackets `< >` for a code feel. Make 3 concepts in `/public/brand/concepts/`, pick the strongest and justify the choice in `BRAND.md`.
- Deliver: `logo-full.svg` (mark + wordmark "ZENFORCE"), `logo-mark.svg`, `logo-white.svg`, `logo-mono.svg`, an animated logo React component
  (stroke-draw-in on first load, subtle red glow pulse on hover), `favicon.ico`, `icon.svg`, `apple-icon.png`, `manifest.webmanifest`, and an OG default image.
- Wordmark: custom-kerned uppercase, with a slight cut detail on the Z. It must stay legible at 24px.

### 5.2 Colour system (red & black, premium, not cheap "gamer" red)
```
--bg-0:        #050505   (page background)
--bg-1:        #0B0B0D   (sections)
--bg-2:        #131316   (cards)
--line:        #232328   (borders)
--text-0:      #F5F5F7   (headings)
--text-1:      #A1A1AA   (body)
--red-500:     #E10600   (primary brand red)
--red-400:     #FF2E2E   (hover / glow)
--red-700:     #8B0000   (deep accents, gradients)
--red-glow:    rgba(255, 46, 46, 0.35)
--success:     #22C55E   (only for "Fixed/Retested" badges)
--warning:     #F59E0B   (Medium severity)
```
- Severity colours for finding cards: Critical (#E10600), High (#FF5A1F), Medium (#F59E0B), Low (#3B82F6), Info (#71717A).
- Texture: subtle noise grain overlay, faint grid lines, and radial red glows behind key elements. Contrast must pass **WCAG AA** for all body text.

### 5.3 Voice
Confident, technical, plain-English, no fear-mongering, no buzzword soup. Short sentences. Speak to CTOs, CISOs, founders and compliance heads.
Every claim must be specific and verifiable.

---

## 6. ⚠️ HONESTY RULES (non-negotiable, also protects SEO & legal standing)

1. **Never invent** certifications, empanelments (CERT-In, CREST, ISO), client names/logos, testimonials, awards, ratings or statistics.
   Put them in `src/config/site.ts` as typed fields that default to **empty**, and render each section **only if data exists**.
   Use clearly marked placeholders in dev (e.g. `[CLIENT_LOGO]`) that never render in production builds.
2. Case studies and the sample report must be labeled **"Illustrative engagement — anonymised / representative of typical findings"** until real, approved ones are added.
3. For compliance: Zenforce provides **readiness, gap assessment, implementation support, VAPT evidence and audit support**. Certification is issued by accredited certification bodies,
   and **SOC 1 / SOC 2 reports are issued by licensed CPA firms**. State this clearly and positively ("we get you audit-ready and stay with you through the audit").
4. Don't copy text from any competitor or reference site.

---

## 7. INFORMATION ARCHITECTURE & PAGES

### 7.1 Header (mega-menu, sticky, blurred glass on scroll)
`Services ▾` · `AI Security ▾` · `Compliance ▾` · `Industries ▾` · `Resources ▾` · `Company ▾` · **[Get a Quote]** (red, magnetic button) · phone icon
Mobile: full-screen animated menu with accordions plus a bottom sticky bar: **Call · WhatsApp · Get Quote**.

### 7.2 Core service pages (VAPT) — each a full landing page, 1,500–2,500 words of genuinely useful copy
| Page | Path | Primary keyword |
|---|---|---|
| VAPT (hub) | `/cybersecurity/vapt` | VAPT services in India / VAPT company in Pune |
| Penetration testing (hub) | `/cybersecurity/penetration-testing` | penetration testing services |
| Web application pentest | `/cybersecurity/penetration-testing/web-application` | web application penetration testing |
| API pentest | `/cybersecurity/penetration-testing/api` | API penetration testing / API security testing |
| Mobile app pentest | `/cybersecurity/penetration-testing/mobile-application` | mobile app penetration testing (Android/iOS) |
| Network pentest: internal | `/cybersecurity/penetration-testing/network/internal` (new) | internal network penetration testing |
| Network pentest: external | `/cybersecurity/penetration-testing/network/external` (new) | external network penetration testing |
| Network (hub) | `/cybersecurity/penetration-testing/network` | network penetration testing |
| Cloud pentest | `/cybersecurity/penetration-testing/cloud` | cloud penetration testing AWS Azure GCP |
| Vulnerability assessment | `/cybersecurity/vulnerability-assessment` | vulnerability assessment services |
| Cloud security assessment | `/cybersecurity/cloud-security-assessment` | cloud security assessment / CSPM review |
| Red teaming (new) | `/cybersecurity/red-teaming` | red team assessment India |
| Source code review (new) | `/cybersecurity/secure-code-review` | secure code review services |
| Virtual CISO | `/cybersecurity/virtual-ciso` | virtual CISO services India |

### 7.3 ⭐ AI / LLM Security: the flagship, most-demanded offering (new section, give it the richest design)
- `/ai-security` (hub): "AI & LLM Penetration Testing"
- `/ai-security/llm-penetration-testing`: mapped to **OWASP Top 10 for LLM Applications (2025)**: Prompt Injection, Sensitive Information Disclosure,
  Supply Chain, Data & Model Poisoning, Improper Output Handling, Excessive Agency, System Prompt Leakage, Vector & Embedding Weaknesses,
  Misinformation, Unbounded Consumption. (Verify the list against owasp.org before publishing.)
- `/ai-security/ai-red-teaming`: jailbreaks, guardrail bypass, harmful-output testing, multi-turn attacks
- `/ai-security/agentic-ai-mcp-security`: AI agents, tool/function calling, MCP servers, plugin permissions, indirect prompt injection via documents/emails/web
- `/ai-security/rag-security`: vector DB access control, retrieval poisoning, tenant isolation, data leakage
- `/ai-security/ai-governance`: ISO/IEC 42001, NIST AI RMF, EU AI Act readiness (advisory)
- Interactive centrepiece: a **"Prompt Injection Playground"** (fully client-side and scripted, no real LLM). The visitor picks an attack
  (direct injection, hidden instruction in a PDF, tool-abuse), watches a fake chatbot get manipulated (typed-out streaming), then toggles **"Zenforce fix applied"** and sees it blocked.
  Include an animated OWASP LLM Top 10 grid: hover a card to flip it and show attack → impact → how we test.

### 7.4 Compliance pages (readiness + VAPT evidence), 1,200–2,000 words each
ISO 27001:2022 · **SOC 1** (new: `/compliance/soc-1`) · SOC 2 (Type I & II) · **HIPAA** (new) · PCI DSS v4.x · **DPDP Act 2023 & DPDP Rules** ·
**GDPR** (new) · CERT-In directions · SEBI CSCRF · RBI cybersecurity · **IRDAI** (new) · **ISO 42001** (new) · **NIST CSF 2.0** (new) ·
Compliance gap assessment · **Vendor/Third-party risk assessment** (new). Keep all existing paths.
Each page includes: who needs it, what the auditor looks for, a readiness timeline graphic (e.g. a 90-day plan), how VAPT maps to its controls,
deliverables, common failure points, an FAQ, and a CTA. Add a `/compliance` hub with an **interactive "Framework Finder"** quiz (upgrade the existing `/tools/framework-finder`):
the visitor answers 5 questions (industry, country, customer type, payments?, health data?, uses AI?) and gets a recommended framework list plus a CTA to book a call.

### 7.5 Industries
Fintech · Banking & NBFC · SaaS · Healthcare · Stockbrokers & AMCs · E-commerce · **Insurance** (new) · **EdTech** (new) · **Manufacturing/OT** (new: Pune is a manufacturing hub) · **Government & PSU** (new).
Each page lists the regulations that apply, typical attack paths, and recommended services.

### 7.6 Location pages (critical for local + international SEO)
- **India:** `/in` (keep) as the India hub, `/locations/pune` (**primary, strongest page**: real office address, embedded Google Map, local phone,
  areas served such as Hinjewadi, Baner, Kharadi, Magarpatta, Viman Nagar, Wakad, Pimpri-Chinchwad, Pune's IT/manufacturing/BFSI context, and travel for on-site internal network tests),
  then `/locations/mumbai`, `/locations/bengaluru`, `/locations/delhi-ncr`, `/locations/hyderabad`, `/locations/chennai`, `/locations/ahmedabad`.
- **International:** `/locations/uae` (Dubai & Abu Dhabi: UAE IA Standard / NESA, Dubai DESC, ADHICS for Abu Dhabi healthcare, UAE PDPL),
  `/locations/usa` (SOC 2, HIPAA, PCI DSS, state privacy laws), `/locations/australia` (Essential Eight, Privacy Act, APRA CPS 234),
  `/locations/uk` (Cyber Essentials, UK GDPR), `/locations/singapore` (MAS TRM, PDPA). Verify every regulation reference before publishing.
- **Anti-doorway rule:** each location page must have ≥ 60% unique content (local regulations, industries, time-zone delivery model, local FAQs, remote/on-site model,
  pricing currency). No find-and-replace city pages. Only claim a physical office where one exists (Pune), and describe the others as "serving X remotely / on-site on request".
- Combined service+city pages for the money keywords only: `/locations/pune/vapt`, `/locations/pune/penetration-testing`, `/locations/pune/iso-27001-consultant`,
  `/locations/uae/vapt`, `/locations/usa/penetration-testing`, each with unique copy.

### 7.7 Resources (content engine for SEO + leads)
- `/case-studies`: hub with filters (service, industry). Create **8 illustrative case studies** (MDX), each with: client profile (anonymised), challenge, scope, attack narrative
  (a step-by-step animated attack chain), findings by severity (chart), remediation, retest result, business outcome, and the services used. Topics:
  1. Fintech: BOLA/IDOR chain in a lending API → access to other borrowers' KYC data (API pentest)
  2. Healthcare SaaS: PHI exposure via a misconfigured S3 bucket + verbose API errors (cloud + HIPAA)
  3. B2B SaaS: SOC 2 Type I readiness in 90 days for an enterprise deal (compliance)
  4. Customer-support LLM chatbot: indirect prompt injection via an uploaded document → data exfiltration through tool calling (AI/LLM)
  5. AWS: IAM privilege escalation from a leaked CI token to admin (cloud pentest)
  6. Manufacturing (Pune): external exposure of RDP/VPN + flat internal network → domain admin (internal + external network)
  7. E-commerce: payment logic flaw allowing price manipulation at checkout (web app + PCI DSS)
  8. EdTech: DPDP Act readiness: consent flows, data mapping, children's data (compliance)
- `/resources/sample-security-report`: an **interactive web version + a downloadable PDF** of a full sample VAPT report for a fictional company ("Northwind Pay — FICTIONAL").
  Include: cover, document control, executive summary with a risk heat-map, scope & rules of engagement, methodology (OWASP WSTG, OWASP API Top 10, PTES, NIST SP 800-115, OWASP LLM Top 10),
  risk rating (CVSS v4.0 + business impact), 8–10 detailed findings (title, severity, CVSS vector, affected asset, description, step-by-step PoC with redacted screenshots drawn as UI mockups,
  impact, remediation with code snippets, references, retest status), a remediation roadmap, and a retest certificate page. Generate the PDF at build time (`@react-pdf/renderer`)
  with the red/black branding and a "SAMPLE" watermark. **Gate the PDF** behind a short form (name, work email, company) as a lead magnet; the web preview stays open for SEO.
- `/resources/security-checklists`: downloadable checklists (Web App, API, Cloud, ISO 27001, SOC 2, DPDP, LLM app security), each gated.
- `/blog`: MDX blog with categories, tags, author pages (E-E-A-T: author bio, certifications, LinkedIn), reading time, a table of contents, related posts and share buttons.
  **Write 12 full, high-quality posts (1,500–2,500 words each)** targeting these keywords:
  1. VAPT cost in India (pricing guide with factors, no fake prices; show ranges as "typical market ranges" only if sourced)
  2. What is VAPT? Complete guide for Indian businesses
  3. How to choose a VAPT company in Pune
  4. OWASP Top 10 for LLM Applications explained with real attack examples
  5. How to pentest an AI chatbot / LLM app: methodology
  6. API penetration testing checklist (OWASP API Security Top 10)
  7. ISO 27001:2022 certification process in India: step by step
  8. SOC 1 vs SOC 2 vs ISO 27001: which one do you need?
  9. DPDP Act compliance checklist for startups
  10. PCI DSS v4 requirements explained for Indian payment companies
  11. Internal vs external network penetration testing
  12. Cloud penetration testing on AWS: what's allowed and what's tested
  Add 20 more post **outlines** in `/content/blog/_drafts/` for future publishing.
- `/resources/field-notes`: breach analyses (keep and upgrade the Bybit piece; cite sources).
- `/glossary`: 40+ security terms (VAPT, BOLA, SSRF, prompt injection, CVSS…), each with its own anchor. Good for featured snippets.

### 7.8 Tools / lead magnets (interactive)
- **VAPT Quote Estimator** `/tools/vapt-cost-estimator`: a multi-step form (asset type, number of apps/APIs/IPs, user roles, environment, compliance driver, timeline)
  → shows an *effort estimate in testing days* (not a price) → "Get exact quote in 24 hours" submit.
- **Framework Finder** (see 7.4).
- **Security Headers Checker** (optional, client-side explanation tool that only explains headers the user pastes in; no scanning of third-party sites).

### 7.9 Company & conversion pages
- `/company/about`: story, mission, values, team (cards with photo placeholders, certifications such as OSCP/OSWE/CEH/CISSP; render only what exists), and the Pune office with a map.
- `/company/methodology`: the 7-step process as a scroll-pinned GSAP timeline, plus the standards we follow.
- `/company/trust`: how we handle client data, NDA, data retention, tester vetting, report encryption, plus `/.well-known/security.txt`.
- `/careers`, `/partners` (channel/referral partners), `/pricing` (engagement models: one-time, quarterly, annual retainer, PTaaS-style continuous; "starting from" only if real numbers are provided in config).
- `/contact`: a multi-step smart form (service → scope → timeline → contact details), Calendly/Cal.com embed (`CAL_LINK` env), WhatsApp, phone, email, the Pune office map, and business hours in IST + "we serve GST/GMT+4/EST/AEST time zones".
- `/thank-you`: a conversion page (fire the GA4 conversion), what happens next, and a sample report link.
- Legal: `/privacy` (DPDP + GDPR aware), `/terms`, `/cookies`, `/disclaimer`, `/responsible-disclosure`.
- A custom **404** page: "Access Denied: 404" glitch animation + terminal-style search + popular links.

---

## 8. HOMEPAGE: SECTION-BY-SECTION (the showpiece)

1. **Preloader** (≤ 1.2s, skipped on repeat visits): the logo stroke draws in, a red scan line passes, then reveal.
2. **Hero:** full viewport. Left: H1 **"VAPT & Penetration Testing Company in Pune: Offensive Security, Practical Compliance"**
   (the visible H1 can be styled as a big headline "Built for trust. Tested against real attacks." with the keyword-rich line as an eyebrow/sub-H1; keep keyword + brand in the real `<h1>`).
   Sub-copy (1–2 lines), CTAs: **[Get a Free Scoping Call]** (red, magnetic) + **[View Sample Report]** (ghost). Trust micro-row: "Manual-first testing · Free retest · Compliance-ready reports · NDA by default".
   Right / background: a **3D React-Three-Fiber scene**: a dark wireframe globe or shield made of particles, with red attack arcs travelling from around the world toward a
   glowing Pune node; the arcs get "blocked" by a pulsing shield. Mouse parallax, slow auto-rotate, drag to rotate. A static SVG/AVIF fallback is used on mobile and with `prefers-reduced-motion`.
   A small terminal card types out: `$ zenforce scan --target api.client.com` → findings streaming in with severity colours.
3. **Logo marquee:** "Trusted by security-first teams" (renders only if logos exist in config; otherwise show a **standards marquee**: OWASP, NIST, PTES, CVSS, ISO 27001, SOC 2, PCI DSS, DPDP).
4. **Stats bar:** count-up numbers (renders only if real values are in config). Fallback: "7-step process / 100% manual verification / Free retest / 24h quote turnaround" (service promises, not fake stats).
5. **Services grid:** 6–8 cards with custom animated SVG icons (radar, API brackets, cloud, network nodes, mobile, AI brain-circuit), a spotlight cursor glow on hover,
   a border beam animation, and a "Learn more →" slide. A dedicated **wide card for AI/LLM pentesting** with a "NEW · Most requested" badge.
6. **AI/LLM security spotlight:** a dark section with a red glow and a mini version of the Prompt Injection Playground.
7. **Compliance section:** "Built for regulated India. Ready for the world." Interactive framework chips (ISO 27001, SOC 1, SOC 2, HIPAA, PCI DSS, DPDP, GDPR, CERT-In, SEBI, RBI…);
   clicking a chip expands a panel: who needs it → timeline → how we help.
8. **The 7-step process:** a horizontally scrolling (pinned) GSAP timeline with a progress line that fills red.
9. **Sample finding showcase:** an animated finding card (IDOR) flips between **Proof → Fix → Retest ✓** (upgraded from the current site).
10. **Attack-path visual:** an animated SVG graph from an entry point to a crown-jewel data store, with nodes lighting up as the user scrolls; then "Zenforce breaks the chain" turns them green.
11. **Industries:** a tabbed or bento grid.
12. **Case-study carousel:** 3 featured case studies with severity breakdown mini-charts.
13. **Why Zenforce:** a comparison table "Automated scanner vs Typical VAPT vendor vs Zenforce" (manual business-logic testing, free retest, compliance mapping, developer-friendly fixes, executive summary, ongoing support).
14. **Certifications row:** team certifications + company certifications (config-driven, hidden if empty).
15. **Testimonials:** config-driven, hidden if empty.
16. **Resources preview:** latest 3 blog posts + sample-report CTA.
17. **FAQ accordion** (8–10 Qs with FAQPage schema).
18. **Final CTA:** a full-width red-glow section, "Find your weaknesses before attackers do", with an inline short form (name, work email, service) + a WhatsApp button.
19. **Footer:** logo, 1-line pitch, NAP (Name, Address, Phone, identical everywhere), email (**use `hello@gozenforce.com` / `sales@gozenforce.com`; recommend moving off Gmail**),
    WhatsApp, LinkedIn/X/Instagram/YouTube, columns (Services, AI Security, Compliance, Industries, Locations, Resources, Company), locations served, legal links, and a
    newsletter signup.

---

## 9. ANIMATION & MOTION SYSTEM

Make it feel like a high-end security product launch, not a template.

- **Global:** Lenis smooth scroll, a custom cursor on desktop (small red dot + ring that grows over links; disabled on touch), a page-transition curtain (red wipe ≤ 400ms),
  a scroll progress bar in red at the top.
- **Text:** GSAP SplitText line/char reveals on headings, a subtle **glitch/scramble effect** on key words ("attackers", "breach") on hover, and a typewriter effect in terminal cards.
- **Cards:** spotlight radial gradient following the cursor, an animated conic "border beam", 3D tilt (max 6°), stagger-in on scroll.
- **Backgrounds:** animated grid with a moving red scan line, noise grain, a radar sweep (reference: nuagesec), floating hex/binary particles (canvas, low density), a cyber "matrix" rain used sparingly.
- **Numbers:** count-up when in view. **Badges:** pulsing "● LIVE" dots.
- **Buttons:** magnetic effect, a red glow on hover, a shine sweep.
- **Section-specific:** pinned horizontal process timeline, an attack-path node animation, a finding-card flip, the Prompt Injection Playground streaming text, and severity bars that animate to width.
- **Performance rules (must follow):** animate only `transform`/`opacity`; lazy-load R3F and GSAP-heavy sections with `dynamic(() => import(...), { ssr: false })` + IntersectionObserver;
  keep the 3D scene under 150 KB gzipped and cap DPR at 1.5; pause animations when off-screen or the tab is hidden; **respect `prefers-reduced-motion`** (turn off parallax, 3D, glitch and smooth scroll);
  never block LCP with animation (the hero H1 must be server-rendered and visible immediately).

---

## 10. IMAGES & VISUALS (you create them; no stock-photo clichés like hooded hackers)

Generate all visuals in code so they are original, sharp, lightweight and on-brand:
- **Custom SVG illustrations** for every service (e.g. API = brackets with intercepted requests; cloud = layered cloud with IAM keys; network = node graph; LLM = chat bubble with an injected payload;
  compliance = document stack with a seal). Use a consistent line style (1.5px strokes, red accents on black).
- **UI mockups as React components** (rendered as real HTML/SVG, not screenshots): a findings dashboard, a severity donut chart, a report page preview, a Burp-style request/response panel
  (with fictional data), a Jira/ticket sync card, a compliance-readiness progress tracker, and a chatbot-under-attack window.
- **Hero 3D scene** (R3F) + a static AVIF poster fallback rendered from it.
- **Dynamic OG images** via `next/og` for every page (title + category + logo + red glow).
- Blog cover images: a generated template (category icon + title + gradient) built with `next/og` or SVG, so every post gets a unique, branded cover automatically.
- Leave clearly marked slots for **real photos** (team, Pune office, events) in `/public/images/real/`, because real photos boost trust and local SEO.
- Every image: descriptive, keyword-aware alt text (e.g. "API penetration testing report showing a critical BOLA vulnerability"), explicit width/height, lazy loading below the fold.

---

## 11. SEO: THE TOP PRIORITY (technical + on-page + local + international)

### 11.1 Technical SEO
- Next.js Metadata API on every route: unique `title` (≤ 60 chars, keyword first, brand last: `VAPT Company in Pune | Penetration Testing Services | Zenforce`),
  unique `description` (140–160 chars with a CTA), `alternates.canonical`, Open Graph, Twitter `summary_large_image`, `robots`.
- `app/sitemap.ts` (split sitemaps: pages, services, locations, blog, case studies) with `lastModified`; `app/robots.ts` pointing to the sitemap; an HTML sitemap page at `/sitemap`.
- **Structured data (JSON-LD)** via a typed helper:
  - `Organization` + `ProfessionalService`/`LocalBusiness` (name, logo, URL, Pune address, geo coordinates, phone, email, opening hours, `areaServed`: India, UAE, US, AU, UK, SG; `sameAs` social links)
  - `Service` on every service/compliance page (with `provider`, `areaServed`, `serviceType`)
  - `FAQPage` on pages with FAQs · `BreadcrumbList` everywhere · `Article`/`BlogPosting` with `author` (Person) on blog posts · `WebSite` with `SearchAction`
  - Validate everything with Google's Rich Results Test format.
- **International targeting:** the site is English. Use one canonical URL set (no duplicated hreflang copies of the same page).
  Target countries with **unique location pages** (7.6), with currency/time-zone/regulation context. Set `lang="en"` and use `en-IN` locale in OG for India pages and the matching locale for country pages.
- Clean semantic HTML: one `<h1>` per page, logical H2/H3, `<main>`, `<nav>`, `<article>`, landmark roles. Internal links use descriptive anchors.
- **Core Web Vitals targets (mobile):** LCP < 2.0s, INP < 200ms, CLS < 0.05. **Lighthouse: Performance ≥ 90 (mobile), SEO 100, Accessibility ≥ 95, Best Practices 100.**
- Trailing-slash and lowercase consistency; 301 redirects map in `next.config` for any changed URL; no orphan pages; custom 404 + 500.
- Breadcrumbs UI on every inner page.

### 11.2 On-page SEO & content rules
- Target keyword in: the title, H1, first 100 words, at least one H2, URL slug, meta description, image alt text and OG title. Use semantic variations naturally; **no keyword stuffing**.
- Each service page structure: Hero (H1 + CTA) → what it is → why it matters (business risk) → **what we test (detailed checklist)** → methodology/standards → tools
  (Burp Suite, Nmap, Nuclei, etc., as appropriate) → deliverables (with a sample-report preview) → timeline → engagement models → related compliance → related case study → FAQ (6–10) → CTA.
- **Internal linking mesh:** every service links to related compliance pages, industries, a case study, 2–3 blog posts and the Pune location page; every blog post links to 2+ service pages.
  Build an automated "Related" component driven by tags.
- **E-E-A-T:** author bios with credentials, a "Reviewed by [Name], OSCP" line on technical posts, the methodology page, the trust page, real contact details, and cited sources (OWASP, NIST, CERT-In, government sites).
- Content must be genuinely expert-level: real attack techniques at a conceptual level, real control mappings, and practical remediation advice. Write for humans first.

### 11.3 Keyword map (assign one primary keyword per page; never let two pages target the same primary keyword)
- **Pune / local:** VAPT company in Pune · penetration testing company in Pune · cyber security company in Pune · VAPT services Pune · ISO 27001 consultant in Pune ·
  SOC 2 consultant Pune · ethical hacking company Pune · security audit company Pune
- **India:** VAPT services in India · penetration testing company India · CERT-In VAPT · VAPT cost in India · web application security testing India · API security testing India ·
  DPDP Act compliance consultant · SEBI CSCRF compliance · RBI cyber security audit · PCI DSS compliance India · ISO 27001 certification India
- **AI:** LLM penetration testing · AI penetration testing services · AI red teaming · prompt injection testing · OWASP LLM Top 10 · GenAI security assessment · AI chatbot security testing · MCP security
- **Service generic:** web application penetration testing · API penetration testing · mobile app penetration testing · internal network penetration testing · external network penetration testing ·
  cloud penetration testing · AWS penetration testing · Azure penetration testing · red teaming services · vulnerability assessment services
- **International:** penetration testing Dubai · VAPT services UAE · NESA compliance consultant · penetration testing company USA · SOC 2 readiness consultant · HIPAA compliance consultant ·
  penetration testing Australia · Essential Eight assessment · penetration testing UK · CREST-style penetration testing (only if accredited)
- Put this map in `SEO_KEYWORD_MAP.md` (page → primary keyword → secondary keywords → search intent).

### 11.4 Local SEO (on-site part)
- Consistent NAP from `site.ts` in the footer, contact page, Pune page and schema.
- Pune page: an embedded Google Map (lazy, click-to-load for performance), directions, nearby landmarks, local FAQs ("Do you do on-site internal network testing in Pune?").
- Link to the Google Business Profile URL (config) and show reviews only if real (config-driven).

---

## 12. CONVERSION (CRO) FEATURES

- A sticky header CTA, a mobile bottom bar (Call / WhatsApp / Quote), and a floating WhatsApp button (`https://wa.me/[NUMBER]?text=` with a prefilled message per page).
- Context-aware CTAs per page ("Get your API pentest quote", "Check your DPDP readiness").
- A multi-step quote form with a progress bar (a higher completion rate than one long form) and an inline short form in the final CTA of every page.
- An exit-intent modal on desktop offering the gated sample VAPT report (once per session, dismissible, not on mobile).
- Trust elements near forms: "NDA before scoping · Reply within 4 business hours · No spam".
- Cal.com/Calendly booking for a "Free 30-min scoping call".
- A thank-you page with next steps + GA4 conversion event.
- A cookie consent banner (DPDP/GDPR-friendly) that controls analytics loading.

---

## 13. SECURITY OF THE WEBSITE ITSELF (a security firm will be judged on this)

- Strict security headers in `next.config` / middleware: **Content-Security-Policy** (nonce-based, allowlist only GTM/GA/Cal/maps), **HSTS** (preload-ready), `X-Content-Type-Options`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options: DENY` / `frame-ancestors 'none'`, COOP/CORP.
- Target an **A+ on securityheaders.com** and Mozilla Observatory.
- Forms: server-side validation, rate limiting, a honeypot, optional Cloudflare Turnstile, no secrets in client code, `.env.example` documented.
- Ship `/.well-known/security.txt` and a responsible disclosure page.
- `npm audit` clean, minimal dependencies, no unused packages.

---

## 14. PROJECT STRUCTURE & DELIVERABLES

```
src/
  app/                 (routes as per section 7; route groups for (marketing), (resources), (legal))
  components/
    ui/                (Button, Card, Badge, Accordion, Tabs, Input, Modal...)
    motion/            (Reveal, SplitText, Magnetic, Spotlight, BorderBeam, CountUp, Marquee, Glitch, Typewriter, ScrollProgress, Cursor)
    three/             (HeroGlobe, ShieldParticles; lazy)
    mockups/           (FindingsDashboard, FindingCard, RequestPanel, ChatbotAttack, ReadinessTracker, ReportPreview)
    sections/          (Hero, ServicesGrid, ProcessTimeline, AttackPath, ComplianceChips, CaseStudyCarousel, FAQ, FinalCTA...)
    seo/               (JsonLd, Breadcrumbs)
    forms/             (QuoteForm, ShortLeadForm, GatedDownload)
  config/site.ts       (ALL business facts and placeholders: name, NAP, phone, WhatsApp, emails, socials, GBP URL, certifications[], clients[], stats[], testimonials[], team[])
  content/             (blog, case-studies, guides, field-notes, glossary: MDX)
  data/                (services.ts, compliance.ts, industries.ts, locations.ts: typed)
  lib/                 (seo.ts metadata helpers, schema.ts, analytics.ts, mail.ts, rate-limit.ts)
public/brand/          (logos, favicon, concepts)
```
Also produce: `README.md` (setup, env vars, deploy to Vercel, how to add a blog post/case study), `BRAND.md` (logo rationale, colours, type, usage),
`SEO_KEYWORD_MAP.md`, `CONTENT_CALENDAR.md` (the next 3 months of blog topics), `LAUNCH_CHECKLIST.md`, and `.env.example`.

---

## 15. DEFINITION OF DONE

- [ ] `npm run build` passes with zero TypeScript/ESLint errors; no console errors in the browser.
- [ ] Every page in section 7 exists, has unique metadata, an H1, schema and breadcrumbs, and appears in the sitemap.
- [ ] All existing gozenforce.com URLs resolve (200 or a 301 to the new equivalent).
- [ ] Lighthouse mobile: Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices 100 on Home, a service page, the Pune page and a blog post.
- [ ] Fully responsive at 360px, 390px, 768px, 1024px, 1440px and 1920px; tested in Chrome, Safari and Firefox. No horizontal scroll anywhere.
- [ ] `prefers-reduced-motion` respected; keyboard navigation and visible focus states; colour contrast AA.
- [ ] Forms send email, rate limiting works, the honeypot works, and GA4 events fire.
- [ ] The security headers config is in place; security.txt is live.
- [ ] No fabricated certifications/clients/stats/testimonials render in production; illustrative content is labeled.
- [ ] The sample report PDF generates, and the gated download works.

---
---

# 🔻 PROMPTS TO PASTE INTO CLAUDE CODE (one at a time)

### PROMPT 0: kickoff (paste first)
```
Read ZENFORCE_PROMPT.md in this folder completely and carefully. It is the full specification for rebuilding gozenforce.com.
Before writing code: (1) use WebFetch to study https://gozenforce.com, https://securityboat.net and https://www.nuagesec.com for structure, motion and
conversion ideas only (never copy their text, images or logos); (2) summarise your understanding in 15 bullet points; (3) list any questions
or missing business details I must provide; (4) propose the final sitemap and the order of phases. Then wait for my "go".
Follow the HONESTY RULES in section 6 at all times.
```

### PHASE 1: foundation, brand & design system
```
Phase 1: Scaffold the Next.js (App Router, TypeScript strict) project with Tailwind, motion, GSAP, Lenis, R3F/drei, MDX, zod, react-hook-form.
Create src/config/site.ts with all placeholders. Design the Zenforce logo (3 SVG concepts → pick one → all variants, the animated logo component, favicon/app icons, manifest),
write BRAND.md, and set up colour tokens, fonts and the base UI + motion component library from sections 5, 9 and 14. Build the header (mega-menu + mobile menu),
footer, cursor, Lenis, page transitions and scroll progress. Add security headers and the robots/sitemap skeletons. Show me a /styleguide page with every component.
```

### PHASE 2: homepage
```
Phase 2: Build the complete homepage exactly as in section 8, with all animations from section 9, including the R3F hero scene with a static fallback,
the terminal typing card, the services grid with spotlight cards, the AI/LLM spotlight, compliance chips, the pinned 7-step timeline, the finding-card flip, the attack-path animation,
the comparison table, the FAQ with schema and the final CTA form. Make it perfect on mobile (360px) and desktop. Run Lighthouse and fix anything below target.
```

### PHASE 3: service pages + AI/LLM security
```
Phase 3: Build every service page from 7.2 and every AI security page from 7.3 using a shared, flexible ServicePage template but UNIQUE, expert, long-form copy
per page (follow the on-page structure in 11.2). Build the Prompt Injection Playground and the OWASP LLM Top 10 flip grid. Add Service + FAQ + Breadcrumb schema.
Create custom SVG illustrations and UI mockups for each page.
```

### PHASE 4: compliance, industries, locations
```
Phase 4: Build all compliance pages (7.4) with readiness timelines and control-to-VAPT mappings, the Framework Finder tool, all industry pages (7.5),
and all location pages + service-city pages (7.6) following the anti-doorway rule. Make /locations/pune the strongest page (NAP, map, local FAQs, LocalBusiness schema).
Verify every regulation you mention against official sources and list your sources in a comment at the bottom of each data file.
```

### PHASE 5: case studies, sample VAPT report, resources
```
Phase 5: Build the case-study hub + the 8 illustrative MDX case studies (7.7) with animated attack chains and severity charts. Build the interactive
sample VAPT report page and the branded PDF (@react-pdf/renderer, SAMPLE watermark, fictional company) with gated download. Build checklists (gated),
field notes, the glossary (40+ terms) and the VAPT Quote Estimator tool.
```

### PHASE 6: blog & content engine
```
Phase 6: Build the MDX blog (categories, tags, authors, TOC, reading time, related posts, share, BlogPosting schema, auto-generated branded cover images via next/og).
Write the 12 full posts listed in 7.7 (1,500–2,500 words each, expert-level, internally linked to service pages, cited sources) plus 20 draft outlines.
Create SEO_KEYWORD_MAP.md and CONTENT_CALENDAR.md.
```

### PHASE 7: company pages, conversion & forms
```
Phase 7: Build the about, methodology, trust, careers, partners, pricing, contact (multi-step form + Cal embed + map), thank-you, legal pages, 404 and 500.
Wire up email sending (Resend/SMTP via env), the lead webhook, rate limiting, the honeypot, optional Turnstile, the WhatsApp button, the mobile bottom bar, the exit-intent modal,
the cookie consent and GA4/GTM events (section 12). Add security.txt and the responsible disclosure page.
```

### PHASE 8: SEO audit, performance, QA & launch
```
Phase 8: Do a full audit against section 11 and the Definition of Done (section 15). Check: unique titles/descriptions, canonicals, one H1 per page, schema validity,
sitemap completeness, internal links (no orphans), the 301 map for old gozenforce.com URLs, alt text, Core Web Vitals, Lighthouse on key pages (mobile),
responsiveness at all breakpoints, reduced-motion, accessibility, security headers, and that no fake data renders. Fix everything, then write LAUNCH_CHECKLIST.md
(include post-launch steps: Google Search Console + sitemap submit, Bing Webmaster, GA4 conversions, Google Business Profile for Pune, citations, review requests, backlink plan).
Give me a final report with a table of every page, its target keyword and its Lighthouse scores.
```
