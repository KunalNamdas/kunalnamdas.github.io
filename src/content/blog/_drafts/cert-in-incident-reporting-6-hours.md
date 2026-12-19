---
status: draft
slug: cert-in-incident-reporting-6-hours
title: "CERT-In incident reporting: the six-hour rule in practice"
keyword: "CERT-In incident reporting"
category: compliance
target_publish: 2027-01-05
target_length: 1500-2500 words
---

# CERT-In incident reporting: the six-hour rule in practice

**Primary keyword:** CERT-In incident reporting  
**Search intent:** Informational: security and IT leads who must set up reporting under the 2022 Directions.  
**Category:** Compliance  
**Target publish date:** 05 January 2027

## Outline

### What the April 2022 Directions require

- Six-hour window from noticing; Annex I incident types; who the Directions apply to; point of contact.

### Which incidents must be reported

- Walk through Annex I categories with plain examples (data breach, ransomware, defacement, compromise of critical systems).

### Logs, clocks and evidence

- 180-day log retention within India; NTP sync to NIC/NPL; what to keep ready before an incident.

### A six-hour playbook

- Hour-by-hour: detect, triage, decide, report, contain. Templates and owners.

### How CERT-In reporting interacts with DPDP and sector rules

- DPDP breach intimation to the Board and users (72-hour detailed report); RBI/SEBI reporting; run them in parallel.

### Common mistakes

- Waiting for full facts; unclear owner; logs outside India; no rehearsal.

## FAQ ideas (3 to 5, for FAQ schema)

- To be drafted from real client questions on this topic.

## Internal links (at least 2 service pages)

- /compliance/cert-in
- /solutions/security-leadership
- /cybersecurity/virtual-ciso

## Sources to cite

- CERT-In Directions 70B (28 Apr 2022)
- CERT-In FAQs on the Directions (May 2022)
- DPDP Rules 2025 (PIB)

## Writing rules

- Keyword in the title, H1, first 100 words, one H2, meta description (140 to 160 characters) and cover alt text.
- No invented statistics, client names or prices. Cite official sources with links.
- Plain headings (no links or code in H2/H3) so the table of contents anchors match.
- To publish: rename to `.mdx` in `src/content/blog/`, convert front matter to `export const meta`, add the slug to `blogSlugs` in `src/data/blog.ts` and to `src/config/routes.ts`.
