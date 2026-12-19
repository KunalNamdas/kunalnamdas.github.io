---
status: draft
slug: mcp-security-risks
title: "MCP security risks: what changes when agents get tools"
keyword: "MCP security risks"
category: ai-security
target_publish: 2027-02-04
target_length: 1500-2500 words
---

# MCP security risks: what changes when agents get tools

**Primary keyword:** MCP security risks  
**Search intent:** Informational: engineers adopting Model Context Protocol servers and agent frameworks.  
**Category:** AI security  
**Target publish date:** 04 February 2027

## Outline

### What MCP is, briefly

- Clients, servers, tools, resources.

### Tool poisoning and malicious servers

- Untrusted tool descriptions; supply chain.

### Over-permissive tools

- Excessive agency; token scopes.

### Authentication and authorisation gaps

- Confused deputy; token passthrough.

### Prompt injection through tool results

- Indirect injection via resources.

### Hardening checklist

- Allowlists, scoped tokens, approvals, logging.

## FAQ ideas (3 to 5, for FAQ schema)

- To be drafted from real client questions on this topic.

## Internal links (at least 2 service pages)

- /ai-security/agentic-ai-mcp-security
- /ai-security/ai-red-teaming
- /ai-security/ai-governance

## Sources to cite

- Model Context Protocol specification (security best practices)
- OWASP LLM06:2025
- MITRE ATLAS

## Writing rules

- Keyword in the title, H1, first 100 words, one H2, meta description (140 to 160 characters) and cover alt text.
- No invented statistics, client names or prices. Cite official sources with links.
- Plain headings (no links or code in H2/H3) so the table of contents anchors match.
- To publish: rename to `.mdx` in `src/content/blog/`, convert front matter to `export const meta`, add the slug to `blogSlugs` in `src/data/blog.ts` and to `src/config/routes.ts`.
