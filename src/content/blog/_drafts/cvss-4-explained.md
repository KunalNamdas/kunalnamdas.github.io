---
status: draft
slug: cvss-4-explained
title: "CVSS 4.0 explained: what changed and how to use it"
keyword: "CVSS 4.0 explained"
category: vapt-pentesting
target_publish: 2027-03-04
target_length: 1500-2500 words
---

# CVSS 4.0 explained: what changed and how to use it

**Primary keyword:** CVSS 4.0 explained  
**Search intent:** Informational: security and engineering teams adopting CVSS v4.  
**Category:** VAPT & pentesting  
**Target publish date:** 04 March 2027

## Outline

### Why CVSS changed

- Released by FIRST in November 2023.

### Base, Threat, Environmental and Supplemental groups

- Nomenclature: CVSS-B, CVSS-BT, CVSS-BE, CVSS-BTE.

### New metrics

- Attack Requirements, subsequent system impact, User Interaction values.

### Scoring examples

- Two sample vectors worked through with the official calculator.

### Limits of CVSS

- Severity vs risk; add business context.

### Using CVSS in your SLA

- Fix timelines by severity and exposure.

## FAQ ideas (3 to 5, for FAQ schema)

- To be drafted from real client questions on this topic.

## Internal links (at least 2 service pages)

- /resources/sample-security-report
- /cybersecurity/vulnerability-assessment
- /glossary

## Sources to cite

- FIRST CVSS v4.0 specification
- FIRST CVSS v4.0 calculator
- NVD CVSS v4 adoption notes

## Writing rules

- Keyword in the title, H1, first 100 words, one H2, meta description (140 to 160 characters) and cover alt text.
- No invented statistics, client names or prices. Cite official sources with links.
- Plain headings (no links or code in H2/H3) so the table of contents anchors match.
- To publish: rename to `.mdx` in `src/content/blog/`, convert front matter to `export const meta`, add the slug to `blogSlugs` in `src/data/blog.ts` and to `src/config/routes.ts`.
