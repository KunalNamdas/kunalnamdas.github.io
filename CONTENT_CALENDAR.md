# Content calendar: January to March 2027 (Q1)

The next three months of blog publishing for gozenforce.com/blog. Each row has an outline in `src/content/blog/_drafts/` with the keyword, intent, H2 structure, internal links and sources. Update this file when a post is published, moved or dropped.

## How we publish

- **Cadence:** every Tuesday, plus a Thursday post every other week (20 posts over 13 weeks).
- **Length and quality:** 1,500 to 2,500 words, written by the people who do the work, every factual claim linked to an official or primary source.
- **SEO rules:** one primary keyword per post, checked against `SEO_KEYWORD_MAP.md` so it does not compete with a service page or another post. Keyword in the title, H1, first 100 words, one H2, the meta description and the cover alt text.
- **Linking:** every post links to at least two service pages and one related post; the new post is then linked from at least one older post.
- **Honesty:** no invented statistics, prices, client names or quotes. Illustrative examples are labelled as such.
- **Authors:** posts are attributed to the Zenforce Security Team until named authors are added to `site.team` with real credentials. Add a named reviewer to technical posts as soon as one is configured.
- **To publish a draft:** move it to `src/content/blog/<slug>.mdx`, convert the front matter to `export const meta` (see an existing post), add the slug to `blogSlugs` in `src/data/blog.ts` and to `src/config/routes.ts`, then run the build. The zod schema rejects missing fields, long titles and descriptions outside 140 to 160 characters.

## Schedule

| # | Date | Title | Primary keyword | Category | Links to |
| --- | --- | --- | --- | --- | --- |
| 1 | Tue 05 Jan 2027 | CERT-In incident reporting: the six-hour rule in practice | CERT-In incident reporting | Compliance | `/compliance/cert-in`, `/solutions/security-leadership` |
| 2 | Thu 07 Jan 2027 | SEBI CSCRF VAPT requirements: frequency, scope and closure | SEBI CSCRF VAPT requirements | Compliance | `/compliance/sebi-cscrf`, `/industries/stockbrokers-amcs` |
| 3 | Tue 12 Jan 2027 | RBI cyber security audit for NBFCs: what inspectors look for | RBI cyber security audit for NBFCs | Compliance | `/compliance/rbi`, `/industries/banking-nbfc` |
| 4 | Tue 19 Jan 2027 | SOC 2 Type 1 vs Type 2: which report should you start with? | SOC 2 Type 1 vs Type 2 | Compliance | `/compliance/soc-2`, `/solutions/customer-security-review` |
| 5 | Thu 21 Jan 2027 | ISO 27001 Annex A controls explained: all 93, grouped by theme | ISO 27001 Annex A controls | Compliance | `/compliance/iso-27001`, `/compliance/gap-assessment` |
| 6 | Tue 26 Jan 2027 | Prompt injection examples: 12 patterns we see in real LLM apps | prompt injection examples | AI security | `/ai-security/llm-penetration-testing`, `/ai-security/ai-red-teaming` |
| 7 | Tue 02 Feb 2027 | RAG security best practices: keeping retrieval in its lane | RAG security best practices | AI security | `/ai-security/rag-security`, `/ai-security/llm-penetration-testing` |
| 8 | Thu 04 Feb 2027 | MCP security risks: what changes when agents get tools | MCP security risks | AI security | `/ai-security/agentic-ai-mcp-security`, `/ai-security/ai-red-teaming` |
| 9 | Tue 09 Feb 2027 | BOLA vs IDOR: the API flaw behind most data leaks | BOLA vs IDOR | VAPT & pentesting | `/cybersecurity/penetration-testing/api`, `/cybersecurity/penetration-testing/web-application` |
| 10 | Tue 16 Feb 2027 | Mobile app security testing checklist (OWASP MASVS) | mobile app security testing checklist | VAPT & pentesting | `/cybersecurity/penetration-testing/mobile-application`, `/cybersecurity/penetration-testing/api` |
| 11 | Thu 18 Feb 2027 | Active Directory attack paths that lead to domain admin | Active Directory attack paths | VAPT & pentesting | `/cybersecurity/penetration-testing/network/internal`, `/cybersecurity/red-teaming` |
| 12 | Tue 23 Feb 2027 | Ransomware readiness checklist for Indian mid-size companies | ransomware readiness checklist | VAPT & pentesting | `/cybersecurity/penetration-testing/network/internal`, `/cybersecurity/red-teaming` |
| 13 | Tue 02 Mar 2027 | How to read a penetration test report (and act on it) | how to read a penetration test report | Buyer guides | `/resources/sample-security-report`, `/cybersecurity/vapt` |
| 14 | Thu 04 Mar 2027 | CVSS 4.0 explained: what changed and how to use it | CVSS 4.0 explained | VAPT & pentesting | `/resources/sample-security-report`, `/cybersecurity/vulnerability-assessment` |
| 15 | Tue 09 Mar 2027 | Vulnerability assessment vs penetration testing: when you need each | vulnerability assessment vs penetration testing | VAPT & pentesting | `/cybersecurity/vulnerability-assessment`, `/cybersecurity/penetration-testing` |
| 16 | Tue 16 Mar 2027 | Azure penetration testing: Microsoft’s rules and what to test | Azure penetration testing | Cloud security | `/cybersecurity/penetration-testing/cloud`, `/cybersecurity/cloud-security-assessment` |
| 17 | Thu 18 Mar 2027 | Kubernetes penetration testing: from pod to cluster admin | Kubernetes penetration testing | Cloud security | `/cybersecurity/penetration-testing/cloud`, `/cybersecurity/secure-code-review` |
| 18 | Tue 23 Mar 2027 | Virtual CISO vs full-time CISO: how to decide | virtual CISO vs full-time CISO | Buyer guides | `/cybersecurity/virtual-ciso`, `/solutions/security-leadership` |
| 19 | Tue 30 Mar 2027 | How to answer a security questionnaire without stalling the deal | how to answer a security questionnaire | Buyer guides | `/solutions/customer-security-review`, `/compliance/soc-2` |
| 20 | Thu 01 Apr 2027 | ISO 42001 requirements: an AI management system in plain English | ISO 42001 requirements | AI security | `/compliance/iso-42001`, `/ai-security/ai-governance` |

## Monthly focus

- **January:** Indian regulation and audits (CERT-In reporting, SEBI CSCRF, RBI for NBFCs, SOC 2 types, ISO 27001 Annex A), timed for annual audit planning, then prompt injection.
- **February:** AI and application depth (RAG, MCP, BOLA vs IDOR, mobile) and infrastructure risk (Active Directory, ransomware readiness).
- **March:** buyer guides and testing basics (reading a report, CVSS 4.0, VA vs PT), cloud (Azure, Kubernetes) and governance (vCISO, security questionnaires). ISO 42001 closes the quarter on 1 April.

## Refresh tasks for published posts

| When | Post | What to check |
| --- | --- | --- |
| January 2027 | `/blog/dpdp-act-compliance-checklist` | Any new MeitY or Data Protection Board notifications; confirm the 18-month phase-in date (around May 2027). |
| January 2027 | `/blog/soc-1-vs-soc-2-vs-iso-27001` | Status of the AICPA proposed 2027 Trust Services Criteria. |
| February 2027 | `/blog/pci-dss-v4-requirements-india` | New PCI SSC publications or SAQ revisions; RBI payment aggregator amendments. |
| February 2027 | `/blog/owasp-top-10-for-llm-applications` | Whether OWASP has announced a new edition of the LLM Top 10. |
| March 2027 | `/blog/cloud-penetration-testing-aws` | Current AWS penetration testing policy (permitted services, prohibited activities). |
| March 2027 | All posts | Broken external links; update `updated` dates only when content actually changes. |

## Distribution checklist (per post)

1. Share on the company LinkedIn page once `site.social.linkedin` is configured.
2. Link the post from the most relevant service page's related-reading list (`src/data/link-index.ts`).
3. Add it to the next newsletter, once the newsletter is enabled in Phase 7.
4. Submit the URL in Google Search Console after deployment.
