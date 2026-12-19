---
status: draft
slug: prompt-injection-examples
title: "Prompt injection examples: 12 patterns we see in real LLM apps"
keyword: "prompt injection examples"
category: ai-security
target_publish: 2027-01-26
target_length: 1500-2500 words
---

# Prompt injection examples: 12 patterns we see in real LLM apps

**Primary keyword:** prompt injection examples  
**Search intent:** Informational: developers and AppSec engineers building LLM features.  
**Category:** AI security  
**Target publish date:** 26 January 2027

## Outline

### Direct vs indirect prompt injection

- Definitions with a diagram.

### Instruction override and role-play

- Sanitised examples, why filters fail.

### Hidden instructions in documents and web pages

- Indirect patterns; markdown image exfiltration.

### Tool and agent hijacking

- Confused deputy; approval bypass.

### Encoding, language and multi-turn tricks

- Why keyword blocklists fail.

### Defences that actually reduce impact

- Containment, least privilege, output controls, human approval.

## FAQ ideas (3 to 5, for FAQ schema)

- To be drafted from real client questions on this topic.

## Internal links (at least 2 service pages)

- /ai-security/llm-penetration-testing
- /ai-security/ai-red-teaming
- /case-studies/llm-chatbot-indirect-prompt-injection

## Sources to cite

- OWASP LLM Top 10 2025 (LLM01)
- Greshake et al. 2023
- NVD CVE-2025-32711

## Writing rules

- Keyword in the title, H1, first 100 words, one H2, meta description (140 to 160 characters) and cover alt text.
- No invented statistics, client names or prices. Cite official sources with links.
- Plain headings (no links or code in H2/H3) so the table of contents anchors match.
- Keep payloads sanitised; describe patterns, not copy-paste exploits against named live products.
- To publish: rename to `.mdx` in `src/content/blog/`, convert front matter to `export const meta`, add the slug to `blogSlugs` in `src/data/blog.ts` and to `src/config/routes.ts`.
