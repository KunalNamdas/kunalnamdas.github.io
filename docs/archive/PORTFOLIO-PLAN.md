# Kunal Namdas: Portfolio Rebuild Plan

**Live URL:** https://kunalnamdas.github.io/kunaalnamdas/ (same URL rahega, Google indexing aur Search Console verification safe rahega)
**Repo:** `KunalNamdas/kunaalnamdas` (GitHub Pages, branch `main`)
**Theme:** Red + black, hacker / offensive-security, heavy motion
**Positioning:** Offensive Security Specialist · **AI & LLM Security (primary, 60–70%)** · Red Teaming · Pentesting

**Kaam karne ka rule:** har phase alag se hoga. Har phase ke end mein aap preview dekhoge, aapke "OK" ke baad hi agla phase shuru hoga. Push bhi aapke "OK" ke baad hi hoga.

---

## Brand & positioning

**Headline**
> **Kunal Namdas**
> Offensive Security Specialist | AI & LLM Security | Red Teaming
> *Securing AI. Simulating Adversaries. Strengthening Digital Defenses.*

**3 pillars** (poori site isi order mein chalegi)

| # | Pillar | Weight |
|---|--------|--------|
| 1 | AI & LLM Security + AI Red Teaming | ~60–70% |
| 2 | Red Teaming & Adversary Simulation (AD, Cloud, External, Purple) | ~20% |
| 3 | Pentesting: Web, API, Network, Cloud | ~15% |

**Visitor ko pehli 5 second mein ye samajh aana chahiye:** "Ye banda AI/LLM apps, agents, RAG, MCP todta hai, legally, manually, aur fix karwata hai."

---

## Design system

| Cheez | Value |
|------|-------|
| Background | `#050505` / `#0a0a0a` + subtle grid/scanline |
| Primary red | `#ff1a1a` (neon), `#b30000` (deep), `#ff3b3b` glow |
| Text | `#e6e6e6` body, `#8a8a8a` muted |
| Accent | Thoda sa `#ff6b00` warning-orange sirf severity badges ke liye |
| Fonts | `JetBrains Mono` (terminal/headings), `Inter` (body). Self-hosted, Google Fonts call nahi |
| Feel | Glitch text, CRT scanlines, red matrix rain, terminal typing, radar sweep, red glow borders |

**Motion library (lightweight, no heavy framework)**
- Canvas: red "matrix / packet rain" background, particle network (AI neurons) jo cursor follow kare
- CSS + vanilla JS: glitch headings, typing effect, scroll-reveal, counters, magnetic buttons
- GSAP + ScrollTrigger (CDN, ~70KB): scroll storytelling, attack-chain timeline, diagram line drawing
- `prefers-reduced-motion` respect karenge (accessibility + Google ko pasand)
- Mobile pe heavy canvas effects halke ho jayenge, taaki speed achhi rahe

---

## Site structure (multi-page = better SEO)

Har important topic ka **apna page, apna title, apna meta description**. Single-page site se ye kaafi zyada Google keywords rank karta hai.

```
/                        Home (intro animation + hero + saare pillars ka summary)
/about/                  About, journey, philosophy, photo
/ai-llm-security/        ★ Main page: 8 expertise areas + AI architecture attack diagram
/ai-red-teaming/         ★ AI red teaming scenarios, objectives, OWASP LLM Top 10 / MITRE ATLAS mapping
/red-teaming/            Adversary simulation: External, Internal/AD, Cloud, Social Eng., Purple
/services/               Web, API, Network, Cloud pentesting (ek page, 4 sections)
/methodology/            7-step pentest + 10-step red team lifecycle (animated timeline)
/projects/               GitHub tools + guides (DorkHunter, DomainInspector, Attack Maps, ...)
/research/               LinkedIn posts / write-ups / case studies (sanitized)
/experience/             Career timeline, certifications, appreciations/testimonials
/contact/                Contact + CTA
/404.html                Hacker-style 404 ("ACCESS DENIED")
```

---

## Phases

### Phase 0: Information collect karna (aap + main)
**Main karunga**
- GitHub se saare repos, descriptions, profile README ke facts nikalna (ho chuka hai)
- Purani site se useful cheezein bachana: `profile.jpg`, project screenshots, favicon, Google verification file

**Aapse chahiye**
- [ ] **Aapka photo:** high quality, preferably dark background (main red-tint + glitch effect laga dunga)
- [ ] **LinkedIn data:** mujhe LinkedIn login nahi chahiye. Do option:
  - (a) LinkedIn → Settings → Data privacy → **Get a copy of your data** → ZIP mujhe de do (best, isme posts, positions, certs, recommendations sab hota hai), **ya**
  - (b) in-app browser mein main aapka profile kholta hoon, aap khud sign-in kar lo, main sirf padhunga
- [ ] **Facts confirm karna** (SEO + trust ke liye galat number nahi daalna):
  - Experience kitne saal? Profile README mein "7+ years" hai, check karo
  - "10,000+ vulnerabilities", "$10M+ losses prevented", "17+ assessments": ye numbers sahi hain?
  - Companies + dates: Nuage Security, TCS, independent consulting, apna business (naam?)
  - Certifications ki exact list + IDs/links (CEH Master, CAPIE, Red Team Pro, NASA Cyber, ...)
  - Appreciation / Hall of Fame / bug bounty acknowledgements (screenshots ya links)
  - Kaunse tools aap **sach mein** use karte ho (garak, PyRIT, promptfoo wagaira tabhi daalenge)
  - Kya services sach mein offer karte ho: Purple Teaming? Social Engineering?
  - Professional email jo site pe dikhana hai
- [ ] **Intro meme / video** jo aap dena chahte ho (file ya link)

**Output:** `content/facts.md`, ek hi jagah saari verified info.

---

### Phase 1: Foundation + design system
- Naya clean project structure (purani files `legacy/` branch mein backup, delete nahi)
- `assets/css/`: tokens (colors, fonts), base, components (cards, badges, buttons, terminal box)
- Shared header/nav (glitch logo `KN`), footer, mobile menu
- Self-hosted fonts, favicon set red theme mein
- Local preview server

**Output:** ek blank page jisme nav, footer, colors, fonts sab final dikhenge. Aap look approve karoge.

---

### Phase 2: Intro animation + Hero (first impression)
- **Boot sequence intro** (~3 sec, skip button ke saath, ek baar hi chalega):
  `> establishing secure channel...` → `> bypassing guardrails...` → `> ACCESS GRANTED` → glitch se naam reveal
- Aapka intro meme yahan integrate hoga
- **Hero:** red matrix/particle background, aapka photo glitch + scanline frame mein, typing headline, 2 CTA:
  **"Let's Secure Your AI"** + **"Explore My Expertise"**
- Live stats counters (sirf verified numbers)
- Scrolling "threat ticker": Prompt Injection · RAG Poisoning · Excessive Agency · BOLA · Kerberoasting ...

**Output:** Home page ka top half poora animated.

---

### Phase 3: AI & LLM Security pages ★ (sabse important)
- `/ai-llm-security/`
  - 8 expertise cards (Prompt Injection, Sensitive Info Disclosure, Insecure Output, Agent & Tool, RAG, MCP, Data & Privacy, Infra), hover pe expand + attack-example terminal
  - **Animated AI architecture attack diagram (SVG + GSAP):** User → Auth → API Gateway → Orchestrator → LLM → RAG/Vector DB → Agents/Tools → MCP → Data/Cloud. Scroll karne pe har layer pe red "attack vector" pulse
  - 6 specialized areas: Chatbot, Agentic AI, RAG, MCP, AI Coding Assistant, Enterprise GenAI
  - OWASP Top 10 for LLM Applications mapping table
- `/ai-red-teaming/`
  - Scenarios grid, objectives, multi-turn attack ka animated chat-demo (fake chat jisme injection hota dikhe)
  - MITRE ATLAS style kill-chain

**Output:** 2 poore pages, diagrams ke saath.

---

### Phase 4: Red Teaming + Pentesting + Methodology
- `/red-teaming/`: 7 capabilities, objectives, **animated attack-path graph** (External → Initial Access → PrivEsc → Lateral → AD → Domain Admin → Objective), Purple Teaming (sirf agar aap confirm karo)
- `/services/`: Web, API, Network, Cloud. Har ek ka coverage checklist + icon animation
- `/methodology/`: 7-step pentest + 10-step red-team, scroll pe line draw hone wali timeline
- Tools section: categories mein, sirf wahi tools jo aap use karte ho

**Output:** 3 pages.

---

### Phase 5: About, Experience, Projects, Research
- `/about/`: story, philosophy, photo
- `/experience/`: career timeline, certifications wall (badge glow), appreciations/testimonials carousel (LinkedIn se)
- `/projects/`: GitHub repos cards (language, stars, description, links). Pinned 6 pehle:
  DorkHunter, DomainInspector, AI-APPLICATION-ATTACK-MAPS, ATTACK-MAPS-FOR-EVERY-INDUSTRY, OWASP-TOP-10-MASTER-GUIDE, CORSExploit-POC
  (GitHub API se stars live aayenge)
- `/research/`: LinkedIn posts ko short write-ups mein convert karna, har post ka apna page (SEO ke liye best). Free learning content ke liye "Learn" tag
- YouTube channel **Computer.Comrades** ka section

**Output:** 4 pages + research articles.

---

### Phase 6: SEO (most important, har phase mein base pehle se rahega, yahan final polish)
- Har page: unique `<title>`, meta description, canonical URL, Open Graph + Twitter card
- **OG images:** har page ka red/black share image (LinkedIn/WhatsApp pe share karne pe achha preview)
- **JSON-LD structured data:** `Person` (naam, jobTitle, sameAs: LinkedIn/GitHub/YouTube/X/Instagram), `ProfessionalService`, `BreadcrumbList`, `Article` (research posts), `FAQPage`
- Target keywords: *AI security expert India, LLM penetration testing, AI red teaming, prompt injection testing, RAG security, MCP security, agentic AI security, offensive security specialist Pune, red team consultant India*
- Semantic HTML (h1 → h2 → h3 sahi order), image `alt`, lazy loading, WebP images
- `sitemap.xml` (saare pages), `robots.txt`, `llms.txt` (AI search engines ke liye), `humans.txt`
- Performance target: **Lighthouse 90+** (Performance, SEO, Accessibility, Best Practices)
- Google Search Console verification file preserve + sitemap submit karna (aap karoge, main steps dunga)
- GitHub profile README, LinkedIn aur YouTube se site pe backlinks

**Output:** Lighthouse report + SEO checklist ticked.

---

### Phase 7: GitHub repos polish (sab public rahenge)
- Saari 49 repos ki **description + topics** set karna (e.g. `ai-security`, `llm-security`, `pentesting`, `osint`, `red-team`)
- Top 6 repos ke README upgrade: banner, screenshots, install/usage, **ethical-use disclaimer**
- Learning repos (Linux, Docker, K8s, Terraform, Jenkins, Git, DSA) ko "Learn" topic + achha README, taaki log padh ke seekh sakein
- Profile README mein naye portfolio + AI focus ka link update
- Kuch bhi private ya delete **nahi** hoga

**Output:** saari repos ki changes list, aapke OK ke baad apply.

---

### Phase 8: Testing + launch
- Chrome, Firefox, mobile, tablet pe test
- Broken links check, reduced-motion check, Lighthouse
- Purani site `legacy` branch mein backup, nayi site `main` pe push (aapke OK ke baad)
- Live URL verify karna

---

## Purani site se kya rakhenge

| Rakhna | Hataana |
|--------|---------|
| `google4e7921fab3c248c2.html` (Search Console) | Tic-tac-toe game files (raju.gif, shyam.gif, audio) |
| `profile.jpg` (jab tak naya photo na mile) | Purane client web projects (foody, vipconstruction, ...) sections |
| Security tools ke screenshots | 50KB ka purana `index.html` |
| Favicon idea (red theme mein redo) | |

Sab kuch pehle `legacy` branch mein backup hoga, kuch bhi permanently lost nahi hoga.

## Tech stack

- Pure **HTML + CSS + vanilla JS**, koi build step nahi. GitHub Pages pe seedha chalega, Google ke liye fast aur crawlable
- GSAP (scroll animations), canvas (background effects), inline SVG (diagrams)
- Koi tracking/analytics nahi, jab tak aap na bolo

## Ek SEO suggestion (optional, aapka decision)

Abhi URL `kunalnamdas.github.io/kunaalnamdas/` hai. Agar repo ka naam **`kunalnamdas.github.io`** kar dein to URL seedha **`kunalnamdas.github.io`** ho jayega: chhota, clean, SEO ke liye thoda better. Purane URL pe redirect daal denge. Aap bologe tabhi karenge, warna current URL hi rahega.
