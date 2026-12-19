# kunal-web: Zenforce → Kunal Namdas (personal brand) plan

**Base:** `zenforce-website` (Next.js 16 · React 19 · Tailwind 4 · GSAP · Lenis · Three.js · MDX)
**Folder:** `D:\kunal-web` (git repo, har phase = ek commit, purana kabhi lost nahi hoga)
**Live target:** `https://kunalnamdas.github.io` (GitHub Pages, static export)
**Positioning:** Offensive Security Specialist · **AI & LLM Security (primary)** · Red Teaming · Pentesting
**Photo:** nahi lagayenge (aapke kehne pe hata diya)

**Har phase ke end mein aapko milega:**
1. Local preview (`localhost:3000`) browser pane mein
2. Kaunsi files bani / badli / hati, uski list (`docs/CHANGELOG.md` mein bhi)
3. Aapka "OK" → tabhi agla phase

---

## Zenforce mein kya hai → Kunal ki site mein kya banega

| Zenforce (company) | Kunal (personal) | Decision |
|---|---|---|
| Home (hero globe, proof strip, services grid, AI spotlight, attack path, process timeline, finding showcase, FAQ, CTA) | Same sections, **first-person** ("I break…"), AI/LLM sabse upar | ✅ Rakhna + rewrite |
| `/ai-security` hub + 5 pages (LLM pentest, AI red teaming, Agentic AI & MCP, RAG, AI governance) + OWASP LLM grid + **Prompt Injection Playground** | Site ka **core** | ✅ Rakhna, sabse zyada detail |
| `/cybersecurity/*` (VAPT, pentest web/API/mobile/network/cloud, red teaming, VA, cloud assessment, secure code review, vCISO) | `/services/*`: pentest + red teaming | ✅ Rakhna (vCISO hata sakte hain) |
| `/company/methodology` | `/methodology` | ✅ Rakhna |
| `/company/about`, `/careers`, `/partners`, `/pricing`, `/company/trust` | `/about` (aapki story), `/experience` (timeline + certs) | 🔁 Convert / hatana |
| `/case-studies/*` (8 scenarios) | `/research/*`: sanitized write-ups, clearly labeled | 🔁 Convert (fake client claims nahi) |
| `/blog/*` (12 posts + 20 drafts) | Blog by **Kunal Namdas** (AI, pentest, red team posts) | ✅ AI/pentest posts rakhna, compliance/Pune-company posts hatana |
| `/resources` (sample report, checklists, field notes), `/glossary` | Same, aapke naam se | ✅ Rakhna |
| `/tools/vapt-cost-estimator`, `/tools/framework-finder` | Company sales tools | ❌ Hatana |
| `/compliance/*` (16 pages) | Aapka focus nahi | ❌ Hatana |
| `/industries/*` (10 pages) | Aapki repo **ATTACK-MAPS-FOR-EVERY-INDUSTRY** se link | 🔁 Optional: "Attack maps by industry" |
| `/locations/*` (19 pages, company local SEO) | Personal brand ke liye nahi | ❌ Hatana |
| Contact form (API + email server), WhatsApp float, cookie banner, analytics | GitHub Pages pe server nahi chalta | 🔁 Contact = email / LinkedIn / Cal link (static) |
| Zenforce logo (Z shield) | **KN** mark, same "struck shield" style | 🔁 Naya logo |
| — | `/projects`: aapki GitHub repos (DorkHunter, DomainInspector, Attack Maps…) | 🆕 Naya page |

---

## Phases

### Phase 1: Foundation + rebrand (sabse pehle)
- Next.js ko **static export** pe convert (GitHub Pages ke liye): API routes, server headers, redirects hatana; OG images build-time pe banana
- `src/config/site.ts` → **Kunal Namdas** (Person, socials, email); `nav.ts` naya menu; `routes.ts` naye pages
- Logo: **KN** mark + wordmark, favicon, app icons
- Company-only pages hatana (compliance, locations, industries, pricing, careers, partners, tools, legal)
- `npm run build` pass hona chahiye
- **Aap dekhoge:** naya header/footer/logo ke saath home page

### Phase 2: Home page
- Hero (globe/visual + typing), proof strip (sirf verified facts), AI spotlight, attack path, process, CTA: sab first-person
- Preloader/boot intro hacker-style

### Phase 3: AI & LLM Security ★
- `/ai-security` hub + LLM pentesting, AI red teaming, Agentic AI & MCP, RAG security (+ AI governance optional)
- OWASP LLM Top 10 grid, Prompt Injection Playground, AI architecture attack diagram
- Content: aapka ChatGPT wala brief (8 expertise areas, scenarios, objectives) yahan jayega

### Phase 4: Offensive services + methodology
- Web, API, mobile, network (internal/external), cloud pentest; red teaming & adversary simulation (AD, cloud, purple)
- `/methodology`: 7-step pentest + 10-step red team timeline

### Phase 5: About · Experience · Projects · Research
- `/about` story + philosophy, `/experience` timeline + certifications (verified only)
- `/projects` GitHub repos cards, `/research` case studies → sanitized write-ups
- LinkedIn posts → research/blog (aapke data export se)

### Phase 6: Blog + resources
- AI/pentest/red-team posts author = Kunal Namdas; drafts (MCP risks, prompt injection examples, RAG best practices, AD attack paths, BOLA vs IDOR…) poore karna
- Glossary, checklists, sample report rebrand

### Phase 7: SEO final pass
- Har page: title ≤60, description 140–160, canonical, OG image, breadcrumbs
- JSON-LD: `Person` (sameAs: LinkedIn, GitHub, YouTube, X, Instagram), `ProfilePage`, `Article`, `FAQPage`, `BreadcrumbList`
- Sitemaps, robots, `llms.txt`, Lighthouse 90+

### Phase 8: Launch
- GitHub repo `KunalNamdas/kunalnamdas.github.io` + GitHub Actions auto-deploy
- Purana `kunalnamdas.github.io/kunaalnamdas/` → naye site pe redirect (purana code `legacy` branch mein backup)
- Search Console verification + sitemap submit (steps aapko dunga)

---

## Honesty rule (Zenforce se hi)
Stats, certifications, testimonials, clients: **sirf real, verified data**. Jab tak `docs/FACTS.md` mein ✅ nahi, site pe nahi dikhega. Ye SEO aur trust dono ke liye zaroori hai.

## Aapse abhi bhi chahiye
- [ ] LinkedIn data export ZIP (posts, positions, certifications, recommendations)
- [ ] Experience: company + role + dates
- [ ] Certifications ki list
- [ ] Contact email jo site pe dikhana hai (abhi: namdaskunaal@gmail.com)
- [ ] Cal.com / Calendly link (optional, "Book a call" button ke liye)
