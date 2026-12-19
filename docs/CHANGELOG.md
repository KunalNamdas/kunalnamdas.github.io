# Changelog

Phase plan: [KUNAL-WEB-PLAN.md](KUNAL-WEB-PLAN.md) · Facts to confirm: [FACTS.md](FACTS.md)

## Homepage hero: AI attack surface instead of the globe (2026-12-20)

The 3D globe looked cut off and out of place, so the hero now shows an animated SVG "attack surface" map: an LLM core with Prompts, RAG, Agents, MCP tools, APIs and Cloud around it, red attack packets moving in, a radar sweep and findings flashing up. No JavaScript or 3D, so it is lighter and the same on mobile; motion is hidden for reduced-motion visitors. `three` was removed.

| What | Where (URL) | Files |
| --- | --- | --- |
| New hero visual; terminal card moved so the core stays visible | `/` | `src/components/sections/AttackSurface.tsx`, `src/components/sections/Hero.tsx` |

## Sample VAPT reports per service, lead forms, new email (2026-12-20)

| What | Where (URL) | Files |
| --- | --- | --- |
| Hub: 7 sample reports, each "Read online" + "PDF" (form first), quote form | `/resources/sample-security-report` | `src/app/resources/sample-security-report/page.tsx` |
| One full report page per service (AI/LLM, web, API, network, cloud, red team, mobile), fictional companies, CVSS v4.0 checked with a calculator | `/resources/sample-security-report/<slug>` | `src/data/sample-reports/*`, `src/components/report/ReportView.tsx` |
| Branded PDF per report, generated before every build (`npm run build:pdfs`) | `/reports/kunal-namdas-sample-<slug>-report.pdf` | `src/pdf/*`, `scripts/build-pdfs.mjs` |
| Enquiry form with service picker → Kunal's Gmail (FormSubmit) | `/contact#form`, report hub | `src/components/forms/*`, `src/lib/forms.ts` |
| Download form (name, email, company, services) → Gmail, then PDF downloads | hub, report pages, service pages | `src/components/forms/ReportDownload.tsx` |
| Each service page links to its own sample report + PDF | service pages | `src/components/service/ServicePage.tsx` |
| Site email is now kunaalnamdas@gmail.com; privacy page mentions FormSubmit | everywhere, `/privacy` | `src/config/site.ts`, `src/app/privacy/page.tsx` |

**Update (2026-12-20):** FormSubmit's activation page failed (500), so forms now post to a Google Apps Script in Kunal's own account (`scripts/gmail-form-mailer.gs`). It emails the lead to Kunal (reply goes to the visitor) and sends the visitor a thank-you from kunaalnamdas@gmail.com as "Kunal Namdas" (download forms include the PDF link). Limits: one thank-you per address per 6 hours, 40 thank-yous and 60 leads a day. To change the script: edit it at script.google.com, then Deploy → Manage deployments → Edit → New version (the URL stays the same).

## Photos, review screenshots and client video (2026-12-19)

| What | Where (URL) | Files |
| --- | --- | --- |
| Client video testimonial (Alasdair Harris, LingoTeach.ai), click to play | `/`, `/about` (reviews section) | `public/media/client-testimonial.mp4`, `src/components/sections/VideoTestimonial.tsx` |
| "The originals, as clients sent them": 6 screenshots, client details blurred; "See the original" link on each review | `/`, `/about`, service pages | `public/media/review-*.webp`, `public/media/email-*.webp`, `src/data/reviews.ts` |
| Photos on recognition cards: Sampada (promo + article), NASA letter, police training | `/`, `/about`, `/experience` | `public/media/*.webp`, `src/config/site.ts`, `src/components/ui/MediaThumbs.tsx` |

Images are cropped, blurred where needed and converted to webp (8–96 KB each). The 60 MB video downloads only when someone presses play.

## Reviews, recognition and red team toolkit (2026-12-19)

What changed and where:

| What | Where (URL) | Files |
| --- | --- | --- |
| Client reviews: 7 quotes, 5.0 badge, featured review | `/`, `/about` | `src/data/reviews.ts`, `src/components/sections/ClientReviews.tsx` |
| 3 matching reviews per service page (AI, API, cloud, web, network) | every service page | `src/components/service/ServicePage.tsx` |
| Recognition: Sampada article, NASA letter (Jan 2025), CRTOM, police training, YouTube channel | `/`, `/about`, `/experience#certifications` | `src/config/site.ts`, `src/components/sections/Recognition.tsx` |
| Real stats: 350+ tests, 5.0 rating, 14 open-source projects, 100% manually verified | `/` (strip under the hero) | `src/config/site.ts`, `src/components/sections/ProofStrip.tsx` |
| Red team toolkit: 57 tools in 10 attack phases, tabbed; new FAQ "Which red team tools do you use?" | `/cybersecurity/red-teaming` | `src/data/red-team-tools.ts`, `src/components/service/RedTeamToolkit.tsx`, `src/data/services/red-teaming.ts` |

SEO: no Review/AggregateRating schema (Google treats self-published reviews as self-serving). Person `award` now lists only recognition items, with dates. All toolkit tools are in the static HTML (inactive tabs are `hidden`, not removed).

Privacy: no client names, no screenshots, no photos of Kunal. The video testimonial waits for permission.

## Phase 8: Launch (2026-12-19)

The site is live at **https://kunalnamdas.github.io**.

### What happened

- New public repo `KunalNamdas/kunalnamdas.github.io`; `main` holds Phases 1–7.
- `.github/workflows/deploy.yml`: every push to `main` runs `npm ci`, `tsc`,
  `npm run build` and deploys `out/` to GitHub Pages. Pages is set to the
  "GitHub Actions" source (GitHub had switched on the legacy Jekyll mode on its own;
  that build was cancelled).
- First deploy took 1m16s. All 61 sitemap URLs, `/llms.txt`, `/robots.txt`,
  OG images and the Google verification file return 200; unknown paths return the 404 page.
- Old repo `KunalNamdas/kunaalnamdas`:
  - Its original site is backed up on the `legacy` branch (same commit as the old `main`).
  - `main` now holds only a redirect page (`index.html` and `404.html`, with `noindex`
    and a canonical pointing at the new site) plus a README.
  - `profile.jpg`, `sitemap.xml` and `robots.txt` were removed from `main`.
  - The photo is gone from the live site (404), but it is still in the
    `legacy` branch and the old git history, because the repo stays public.
  - Repo description and homepage now point to the new site.

### Search Console (to do, needs your Google login)

1. Open https://search.google.com/search-console, then Add property, then **URL prefix**, and enter
   `https://kunalnamdas.github.io/`.
2. Choose the **HTML file** method. `google4e7921fab3c248c2.html` is already live at the root,
   so if Google shows that same file name, just click **Verify**. If it shows a different
   name, send it over and it gets added to `public/`.
3. Sitemaps: submit `sitemap.xml`.
4. URL Inspection: request indexing for `/`, `/ai-security`, `/about` and `/blog`.
5. Optional: Bing Webmaster Tools can import the property from Search Console.

## Phase 7: SEO final pass (2026-12-19)

Branch `phase-7/seo-final`. An audit of every built page found the site
already in good shape; this phase fixes what it found and adds `llms.txt`.
Nothing is deployed.

### New

| URL | What it is |
| --- | --- |
| `/llms.txt` | Markdown map of the site for AI assistants (llmstxt.org): about, AI security first, offensive services, every post, case studies. Generated from the same data as the pages. |

### Fixed

- Person JSON-LD `image` pointed at `/opengraph-image`, which a static export does not produce (96 pages); now `/og/home.png`.
- ProfilePage JSON-LD `url` and `@id` now point at `/about` instead of the home page.
- `/blog/authors/kunal-namdas`: meta description was 134 characters; now 155.

### Audit results

- 62 indexable pages: every one has a 10–60 character title, a 140–160 character description, a self-referencing canonical, OG image, OG title, Twitter card, exactly one H1 and breadcrumbs. No duplicate titles or descriptions.
- 33 tag pages are `noindex` on purpose (thin content); they stay out of the sitemap.
- Sitemap index (4 sitemaps, 61 URLs plus home) matches the indexable pages exactly. `robots.txt` allows crawling only in the production build.
- Every OG image and JSON-LD URL on the site resolves to a built file.
- Lighthouse 13.9.1 (mobile, local static build):

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | 74 | 100 | 100 | 100 |
| `/ai-security` | 66 | 100 | 100 | 100 |
| `/blog/prompt-injection-examples` | 97 | 100 | 100 | 100 |
| `/about` | 90 | 100 | 100 | 100 |

LCP is 1.1–1.6 s and CLS is 0. The lower performance scores come from total
blocking time on the animation-heavy pages (React runtime plus continuous
motion under 4x CPU throttling); canvas effects already pause off-screen and
under reduced motion. Cutting further means reducing motion, which is a design
decision left open.

#### Performance follow-up

The first Lighthouse numbers above (74 and 66) were taken right after a build,
while the machine was still busy; quiet re-runs gave 95–98 (home) and 89–95
(`/ai-security`). Two changes then cut the remaining main-thread and GPU work
without changing the motion:

- Service pages (all 19, including `/ai-security`): sections below the fold use
  `cv-auto` (`content-visibility: auto`), as the home page already did. Initial
  layout drops from about 2,340 to 1,090 objects.
- Below the `lg` breakpoint, the fixed header, mobile bottom bar and sticky
  "On this page" bars use a 95–97% opaque background instead of
  `backdrop-filter` blur, and `RedGlow` drops its extra 64px blur (its radial
  gradient already fades). Desktop is unchanged.
- `SmoothScroll`: after an in-page anchor scroll, Lenis settles on the target
  again, because `cv-auto` sections only learn their real height as they pass
  (the FAQ link had landed 307px past its heading).

Result on `/ai-security`, 5 runs: 97, 95, 97, 97, 89 (median 97; TBT about
190 ms). Main-thread work fell from about 1.36 s to 0.8 s and GPU work from
4.5 s to 2.7 s. Home: 98 and 97 on a quiet machine. Runs taken while the
machine was busy still drop to about 70.

## Phase 6: Blog and resources (2026-12-19)

Branch `phase-6/blog-resources`. Five new long-form posts (three AI security,
one red teaming, one API), a new Red teaming blog category, first person
across the blog, and resources cleaned of claims the site cannot back up.
Nothing is deployed.

### New pages

| URL | What it is |
| --- | --- |
| `/blog/prompt-injection-examples` | 12 prompt injection patterns (direct, indirect, tool hijacking) and defences |
| `/blog/mcp-security-risks` | MCP risks: tool poisoning, over-permissive tools, token passthrough, injection via tool results; hardening checklist |
| `/blog/rag-security-best-practices` | Retrieval-time access control, ingestion hygiene, vector store protection, canary testing |
| `/blog/active-directory-attack-paths` | Credential reuse, Kerberoasting, AD CS, relay, ACL abuse, DCSync, with ATT&CK IDs and fixes |
| `/blog/bola-vs-idor` | BOLA vs IDOR, why scanners miss it, data-layer fix, CI tests |
| `/blog/category/red-teaming` | New category; categories now ordered AI security, Red teaming, Pentesting, Cloud |

### Changed

- `/blog`: new title, H1 and FAQs in first person; 6 existing posts first person, "updated" 2026-12-19, removed cost-estimator mention.
- `/glossary`: AI-first title, description and featured terms; 8 new terms (AD CS, AS-REP roasting, DCSync, Excessive agency, MITRE ATLAS, MITRE ATT&CK, NTLM relay, Tool poisoning); Kerberoasting and IDOR link to the new posts.
- `/resources`, `/resources/sample-security-report`, `/case-studies`: removed claims of a downloadable PDF and a details form (neither exists); checklists listed LLM first.
- Blog author schema now points at the site's Person entity.
- Drafts published or dropped: the five above moved out of `_drafts`; SOC 2 draft removed.
- `.prettierignore`: `*.mdx`, because prettier merges lists inside `<Callout>` into one paragraph.

### Checks

- Build passes (97 HTML files), `tsc` clean, lint 0 errors, 0 broken internal links.
- Mobile 375: no overflow on blog, new posts, glossary and resources; callout checklists render as lists.

## Phase 5: About, experience, projects and research (2026-12-19)

Branch `phase-5/profile-research`. Three new pages built only from checkable
facts (education records and public GitHub repositories), a research hub that
puts AI security first, and case studies cleaned of the last company and
location claims. Nothing is deployed.

### New pages

| URL | What it shows |
| --- | --- |
| `/projects` | 14 curated GitHub repositories, filterable by AI & LLM security, attack maps & guides, offensive tools and cloud; animated filter and cards; `SoftwareSourceCode` JSON-LD |
| `/experience` | Skills matrix (AI & LLM security first), a journey timeline built from repository and education dates, and role and certification sections that appear only once confirmed in `site.ts` |
| `/research` | Research hub: AI research first (attack maps, methodology, prompt injection case study, AI articles), then case studies, articles, field notes and reference material |

### Changed pages

| URL | What changed |
| --- | --- |
| `/about` | Experience, certification and education blocks moved to `/experience`; new "Work you can read today" strip with featured repositories |
| `/case-studies` | New title and description (AI, API, cloud), real count instead of "eight", first person, AI case study first, "Compliance readiness" and EdTech filters removed |
| `/case-studies/manufacturing-network-domain-admin` | Renamed from `pune-manufacturing-network-domain-admin` (nothing is live yet, so no redirect is needed) |
| All 6 case studies | Actions written as "the tester", since they are illustrative, not my named engagements |
| Home | Globe label now reads INDIA instead of PUNE |
| Header and footer | Research points to `/research`; Experience & skills and Projects added under About; Projects under Research |

### New files

| File | What it does |
| --- | --- |
| `src/data/projects.ts` | Curated repository data (no star counts, as they change) |
| `src/components/projects/ProjectExplorer.tsx` | Client filter with animated layout; all cards are in the static HTML |
| `src/components/sections/ExperienceBlocks.tsx` | Journey timeline, skill matrix, role list, certification list |
| `src/app/projects/page.tsx`, `src/app/experience/page.tsx`, `src/app/research/page.tsx` | The three new pages |

### Other changed files

- `src/config/nav.ts`, `src/config/routes.ts`, `src/app/og/[...slug]/route.tsx`: new routes, sitemap and OG images
- `src/lib/schema.ts`: `projectsSchema()`
- `src/content/schema.ts`, `src/lib/content.ts`, `src/data/link-index.ts`, `src/data/glossary.ts`: case study services, order and slug
- `src/content/case-studies/*.mdx`, `src/data/services/*` (7 files): case study key renamed to `manufacturingAd`
- `src/components/three/GlobeSvg.tsx`

### Checks

- `npm run build` passes (76 HTML files), `tsc` clean, lint 0 errors, 0 broken internal links.
- No "Pune", "Hinjewadi" or "vCISO" left in any built page.
- Desktop 1440 and mobile 375: no horizontal overflow on the new and changed pages; project filter tested.

### Still waiting on Kunal

- Professional roles with dates, certifications with verify links, and impact numbers. The sections exist and render automatically once added to `src/config/site.ts`.

## Phase 4: Offensive services and methodology (2026-12-19)

Branch `phase-4/offensive-services`. All 14 offensive service pages and
`/methodology` are now first person, unconfirmed company claims are gone, red
teaming covers AD, Kerberos, cloud and AI systems, and the methodology page has
a 10-step red team lifecycle and a tools table. Nothing is deployed.

### Pages

| URL | What changed |
| --- | --- |
| `/cybersecurity` | Now "Offensive security services": AI security and red teaming first, vCISO removed, "from Pune" and compliance-readiness claims removed |
| `/cybersecurity/red-teaming` | New groups: Active Directory & Kerberos, Cloud & identity, AI systems as a target; 3 scenarios (phish to Domain Admin, AD CS certificate abuse, cloud via the copilot); new SEO title and description |
| `/cybersecurity/penetration-testing/web-application`, `/api`, `/cloud`, `/mobile-application`, `/network/internal`, `/network/external` | 3 attack scenarios each, with OWASP Top 10, OWASP API Top 10 (2023), MASVS or MITRE ATT&CK IDs |
| `/cybersecurity/vapt` | "Pune team" and international client list removed; honest answer that I am not CERT-In empanelled |
| `/cybersecurity/penetration-testing`, `/network`, `/vulnerability-assessment`, `/cloud-security-assessment`, `/secure-code-review` | First person; "testers", "dedicated team" and on-site Pune claims removed |
| `/methodology` | 10-step red team lifecycle (Prepare → Attack → Learn, ATT&CK tactic IDs), tools table, new title and description |

### Removed claims (not in FACTS.md)

- "Pune team", "on-site in Pune / Hinjewadi / Chakan", "my Pune base"
- "clients in India, the UAE, the US, the UK, Australia and Singapore"
- Virtual CISO service, "dedicated team", "readiness and implementation support"
- Blog intro "written by the team that runs VAPT engagements"; resources intro "two free tools"
- Industry tags on all service pages

### New files

| File | What it does |
| --- | --- |
| `src/components/sections/RedTeamLifecycle.tsx` | 10-step red team timeline, centre spine on desktop, left spine on mobile, phase colours, ATT&CK tactic tags |

### Changed files

- `src/data/services/*.ts` (14 offensive files): first person, claims removed, scenarios added, industries removed
- `src/app/methodology/page.tsx`: lifecycle, tools table, first person
- `src/components/service/ServicePage.tsx`: scenario heading counts scenarios; header wraps on mobile
- `src/lib/lead-options.ts`: "Red teaming" added; "Virtual CISO" and "Compliance readiness" removed
- `src/content/case-studies/*.mdx`, `src/data/link-index.ts`: Pune wording removed from titles and descriptions
- `src/components/three/GlobeSvg.tsx`, `src/components/service/NetworkCompare.tsx`, `src/components/landing/blocks.tsx`
- `src/app/blog/page.tsx`, `resources/page.tsx`, `resources/field-notes/*`, `case-studies/*`, `responsible-disclosure/page.tsx`, `not-found.tsx`: first person

### Checks

- `npm run build` passes, `tsc` clean, lint 0 errors, 0 broken internal links.
- Desktop and mobile (375): no horizontal overflow on red teaming and methodology.

### Left for Phase 5

- Case study URL `/case-studies/pune-manufacturing-network-domain-admin` still has "pune" in the slug (and so in the HTML sitemap label). Renaming it needs a redirect plan, so it moves with the case-study rework.

## Phase 3: AI & LLM security pages (2026-12-19)

Branch `phase-3/ai-security`. The AI security hub and its four service pages are
now first person, drop company-only content, and gain an interactive AI
architecture attack map and real-world attack scenarios. Nothing is deployed.

### Pages

| URL | What changed |
| --- | --- |
| `/ai-security` | New attack map, AI expertise grid, 3 attack scenarios; playground and OWASP LLM Top 10 grid kept; broken AI governance card removed |
| `/ai-security/llm-penetration-testing` | First person, 3 scenarios (prompt to API key, chat output to XSS, denial of wallet) |
| `/ai-security/ai-red-teaming` | First person, 3 scenarios (slow-burn jailbreak, multilingual bypass, confidently wrong) |
| `/ai-security/agentic-ai-mcp-security` | First person, 3 scenarios (email agent hijack, over-privileged MCP server, tool shadowing) |
| `/ai-security/rag-security` | First person, 3 scenarios (late filtering, poisoned wiki, deleted but still answering) |

### New files

| File | What it does |
| --- | --- |
| `src/data/ai-architecture.ts` | Four zones, nine components and nine numbered attack points with OWASP LLM IDs, test approach and fix |
| `src/components/ai/AiArchitectureDiagram.tsx` | Interactive attack map: markers light up their component, a panel shows how I test it and the fix; auto-cycles, reduced-motion safe, vertical on mobile |

### Changed files

| File | Change |
| --- | --- |
| `src/components/service/ServicePage.tsx` | Shared template: attack-map and AI-expertise blocks, attack-scenarios section, dynamic "on this page" nav, first-person headings, industries optional, AI pages show "Frameworks" instead of "Compliance" |
| `src/data/services/types.ts` | `scenarios` field, `ai-architecture` and `ai-expertise` extras, `industries` optional |
| `src/data/services/ai-security.ts`, `llm-penetration-testing.ts`, `ai-red-teaming.ts`, `agentic-ai-mcp-security.ts`, `rag-security.ts` | First person; scenarios added; SOC 2, DPDP and industry tags removed; frameworks kept (ISO/IEC 42001, NIST AI RMF, EU AI Act, ISO 27001, GDPR) |
| `src/data/owasp-llm.ts`, `src/components/ai/OwaspLlmGrid.tsx` | "How I test" wording |
| `src/data/glossary.ts`, 3 blog posts, `cybersecurity.ts`, `cloud-security-assessment.ts`, `red-teaming.ts` | Fixed 8 broken internal links left from Phase 1 (removed compliance, vCISO, cost-estimator and missing-post links) |

### Checks

- `npm run build` passes (73 HTML files), `tsc` clean, lint 0 errors.
- Link check over `out/`: 0 broken internal links.
- Desktop (1440) and mobile (375): no horizontal overflow.

### Left for Phase 4

- `/cybersecurity` hub still describes vCISO and "from Pune" company services; it is rewritten with the offensive service pages.

## Phase 2: Home page redesign, AI-first (2026-12-19)

Branch `phase-2/home-redesign`. The home page now leads with AI and LLM security
(about two thirds of the page), then red teaming, then web, API, network and cloud
pentesting. All copy is first person. Nothing is deployed.

### Result

- Home order: boot intro → hero → proof strip → prompt-injection playground →
  AI attack surface → AI expertise → services → red team kill chain → process →
  finding → case studies → why me → trust → resources → FAQ → final CTA.
- `npm run build` passes, `tsc` is clean, lint has 0 errors. Desktop (1440) and
  mobile (375) checked in the browser: no horizontal overflow, no 404s.

### New files

| File | What it does |
| --- | --- |
| `src/components/motion/RoleRotator.tsx` | Types and deletes roles after `whoami` in the hero (static under reduced motion) |
| `src/components/sections/AiAttackSurface.tsx` | Interactive six-layer AI stack (inputs → guardrails → model → RAG → agents/MCP → data/cloud) with attacks, test approach and OWASP LLM IDs; auto-cycles, keyboard tabs |
| `src/components/sections/AiExpertise.tsx` | Eight AI security specialities with framework tags, plus a self-declared focus split bar |

### Changed files

| File | Change |
| --- | --- |
| `src/data/home.ts` | Rewritten: AI-first services, attack layers, expertise, focus split, red team capabilities, first-person steps and FAQs; compliance frameworks and industries removed |
| `src/app/page.tsx` | New section order, AI sections first |
| `src/components/sections/Hero.tsx` | Availability pill, role rotator, new intro copy and trust list, "Explore AI Security" CTA |
| `src/components/sections/TerminalCard.tsx` | Fictional LLM probe: prompt injection, tool-call exfiltration, prompt leak, token spend, mapped to OWASP LLM IDs |
| `src/components/sections/Preloader.tsx` | Hacker boot intro: KN shield with cut mask, scan line and four boot lines (with the system-prompt joke), CSS only |
| `src/app/layout.tsx` | Preloader removal timeout 1.4 s → 1.5 s |
| `src/components/sections/AttackPath.tsx` | Now a red team kill chain (recon → initial access → Kerberoasting → lateral movement → Domain Admin) with fixes, capability chips and a red teaming link |
| `src/components/sections/ServiceIcon.tsx` | New animated icons: target, agent, database |
| `src/app/globals.css` | `packet-fall` keyframes for the attack-surface packet |
| `ServicesGrid`, `AiSpotlight`, `ProcessTimeline`, `FindingSection`, `FindingShowcase`, `CaseStudyCarousel`, `FaqSection`, `WhyMe` | Copy moved to first person and AI-first wording |

### Still placeholder or pending

- The focus split (~65 / 20 / 15) is stated as how I spend engagement time; adjust it if you want other numbers.
- Featured case studies are illustrative; their pages come back in Phase 5–6.
- The `/ai-security/*` pages linked from the home page exist but get their full redesign in Phase 3.

## Phase 1: Foundation, rebrand and static export (2026-12-19)

Branch `phase-1/rebrand-static-export`. The Zenforce company site becomes Kunal Namdas's
personal site, and the site now builds as a static export for GitHub Pages
(`kunalnamdas.github.io`). Nothing is deployed yet; launch is Phase 8.

### Result

- `npm run build` writes the full site to `out/`: 72 HTML pages, sitemaps, `robots.txt`,
  RSS, `security.txt` and 1200×630 OG images as `.png` files.
- `tsc` clean, ESLint 0 errors. No "Zenforce" left in `src/`, `public/` or the build output.
- Previewed from `out/` at `http://localhost:3001` (launch config `kunal-web-static`).

### Identity and SEO

- `src/config/site.ts`: personal identity (name, job title, tagline, email, socials,
  education). Certifications, stats, testimonials and experience stay **empty** until
  confirmed in `docs/FACTS.md`. Nothing unverified is published.
- `src/lib/schema.ts`: Organization/LocalBusiness replaced by **Person**, WebSite and ProfilePage
  JSON-LD. `ORG_ID` is kept as an alias of `PERSON_ID` for older imports.
- `src/app/layout.tsx`: title template `%s | Kunal Namdas`, `profile` Open Graph, default OG
  image `/og/home.png`, Person + WebSite JSON-LD on every page.
- Page titles are rewritten to keep "| Kunal Namdas" where the title stays ≤ 60 characters.
- `robots.txt` allows crawling only when `SITE_ENV=production` (set in `.env.production`).
- OG images are served as `/og/<path>.png`. This fixes a file-vs-folder clash in the export,
  and crawlers get a real `image/png`.

### Brand

- New **KN shield** mark: the K and N are cut out of the shield. The wordmark now reads
  **KUNAL NAMDAS**. The source of truth is `src/components/brand/geometry.json`.
- `scripts/build-brand.py` regenerates `public/brand/*.svg`, `src/app/icon.svg`,
  `favicon.ico`, `apple-icon.png` and `public/icons/*.png` (`npm run brand:assets`).
- The photo is **not used**, as requested. The old site's photos are git-ignored and never published.

### Pages

- **New / rewritten:** `/about` (personal; experience and certificates render only once
  confirmed), `/contact` (email, LinkedIn, GitHub, optional booking link; no forms),
  `/privacy` (no cookies, no tracking), `/disclaimer`, `/responsible-disclosure`,
  `/resources/security-checklists` (LLM checklist first, every check open on the page),
  `/resources/sample-security-report` (gated PDF removed).
- **Moved:** `/company/about` to `/about`, and `/company/methodology` to `/methodology`.
- **Home:** hero copy, title and description are personal. Compliance and Industries
  sections are removed. The full redesign is Phase 2.
- **Header, footer, mobile menu, mobile bottom bar:** the phone/WhatsApp/quote CTAs are replaced
  by **Let's Talk**, Email and LinkedIn.
- **Blog:** the only author is `kunal-namdas`. Categories are now AI security, VAPT &
  pentesting and Cloud security.

### Removed (company-only or needs a server)

- Routes: careers, compliance (all), industries, locations, `/in/*`, partners, pricing,
  solutions, tools (estimator, framework finder), `/api/*`, company/trust, thank-you,
  cookies, terms, styleguide.
- Data: compliance, industries, locations, solutions, vCISO and AI-governance services.
  Also the six compliance or Pune blog posts and two compliance case studies.
- Components: forms, analytics, cookie consent, WhatsApp float, exit intent, and the
  compliance, industry, location and map sections.
- Server code: mail, rate limiting, Turnstile, gated downloads, the PDF build, security headers
  and redirects (not supported by static export).
- Packages: `@react-pdf/renderer`, `nodemailer`, `react-hook-form`, `@hookform/resolvers`,
  `esbuild`.
- Every internal link to a removed route is either dropped or repointed to a live page.

### Build and config

- `next.config.ts`: `output: 'export'` and `images.unoptimized`. No headers or redirects.
- Static route handlers (`robots`, `manifest`, sitemaps, RSS, OG, `security.txt`) are marked
  `force-static`.
- `scripts/fix-export-segments.mjs` runs as `postbuild`. It works around a Next.js 16.5 bug on
  **Windows only**: segment prefetch files were written as folders, so client navigation
  prefetches returned 404. It does nothing on Linux (GitHub Actions).
- `.env.production` holds public build values (`SITE_ENV`, `NEXT_PUBLIC_SITE_URL`).
  `.env.example` is trimmed to what the static site uses.
- `public/google4e7921fab3c248c2.html` keeps the existing Google Search Console
  verification.

### Still open (later phases)

- **Phase 2:** home redesign. Hero, services grid and the remaining home sections still use
  the base copy (VAPT/compliance wording in `src/data/home.ts`).
- **Phases 3–4:** service pages still use "we" in places and Indian-regulator references. These
  will be rewritten to first person, with AI security first.
- `docs/FACTS.md`: experience dates, certifications and any impact numbers need your
  confirmation before they appear.
