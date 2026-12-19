/**
 * Titles + paths of linked content (blog: Phase 6, case
 * studies: Phase 5, industries/compliance/locations: Phase 4). Service pages
 * link to these so the internal-link mesh exists from day one; links skip
 * prefetching until the target route is registered as built.
 */

export const posts = {
  vaptCost: { title: 'VAPT cost in India: what actually drives the price', href: '/blog/vapt-cost-in-india' },
  whatIsVapt: { title: 'What is VAPT? A complete guide for Indian businesses', href: '/blog/what-is-vapt' },
  chooseVaptPune: { title: 'How to choose a VAPT company in Pune: a buyer’s checklist', href: '/blog/how-to-choose-a-vapt-company-in-pune' },
  owaspLlm: { title: 'OWASP Top 10 for LLM Applications, explained with real attacks', href: '/blog/owasp-top-10-for-llm-applications' },
  pentestChatbot: { title: 'How to pentest an AI chatbot: a step-by-step methodology', href: '/blog/how-to-pentest-an-ai-chatbot' },
  apiChecklist: { title: 'API penetration testing checklist (OWASP API Security Top 10)', href: '/blog/api-penetration-testing-checklist' },
  iso27001India: { title: 'ISO 27001 certification process in India, step by step (2022 edition)', href: '/blog/iso-27001-certification-process-india' },
  socVsIso: { title: 'SOC 1 vs SOC 2 vs ISO 27001: which one do you need?', href: '/blog/soc-1-vs-soc-2-vs-iso-27001' },
  dpdpChecklist: { title: 'DPDP Act compliance checklist for startups', href: '/blog/dpdp-act-compliance-checklist' },
  pciV4: { title: 'PCI DSS v4 requirements explained for Indian payment companies', href: '/blog/pci-dss-v4-requirements-india' },
  internalVsExternal: { title: 'Internal vs external network penetration testing: which do you need?', href: '/blog/internal-vs-external-network-penetration-testing' },
  awsPentest: { title: 'AWS penetration testing: what’s allowed and what’s tested', href: '/blog/cloud-penetration-testing-aws' },
} as const

export const industries = {
  fintech: { name: 'Fintech', href: '/industries/fintech' },
  banking: { name: 'Banking & NBFC', href: '/industries/banking-nbfc' },
  saas: { name: 'SaaS', href: '/industries/saas' },
  healthcare: { name: 'Healthcare', href: '/industries/healthcare' },
  brokers: { name: 'Stockbrokers & AMCs', href: '/industries/stockbrokers-amcs' },
  ecommerce: { name: 'E-commerce', href: '/industries/e-commerce' },
  insurance: { name: 'Insurance', href: '/industries/insurance' },
  edtech: { name: 'EdTech', href: '/industries/edtech' },
  manufacturing: { name: 'Manufacturing & OT', href: '/industries/manufacturing-ot' },
  government: { name: 'Government & PSU', href: '/industries/government-psu' },
} as const

const illustrative = (x: { title: string; slug: string; industry: string; summary: string; result: string }) => x

export const cases = {
  lendingBola: illustrative({
    slug: 'fintech-lending-api-bola',
    title: 'One ID change exposed every borrower’s KYC',
    industry: 'Fintech',
    summary: 'A BOLA/IDOR chain in a lending API let any logged-in borrower download other borrowers’ PAN, Aadhaar-masked KYC files and bank statements.',
    result: 'Object-level checks added at the data layer and retested clean within nine days.',
  }),
  healthS3: illustrative({
    slug: 'healthcare-saas-s3-phi-exposure',
    title: 'Verbose errors pointed straight at patient records',
    industry: 'Healthcare SaaS',
    summary: 'Stack traces from a reporting API leaked a bucket name; the bucket allowed listing, exposing exported patient reports.',
    result: 'Bucket locked down, errors sanitised, access logging and alerts added.',
  }),
  soc2: illustrative({
    slug: 'saas-soc2-type1-90-days',
    title: 'SOC 2 Type I readiness in 90 days for an enterprise deal',
    industry: 'B2B SaaS',
    summary: 'A 40-person SaaS team needed a SOC 2 report to close a US enterprise customer. We ran readiness, the pentest and evidence collection in parallel.',
    result: 'Audit fieldwork started on day 84 with no open readiness gaps.',
  }),
  llmPdf: illustrative({
    slug: 'llm-chatbot-indirect-prompt-injection',
    title: 'A PDF that made the support bot leak data',
    industry: 'SaaS',
    summary: 'Hidden instructions in an uploaded document hijacked a support chatbot and sent ticket data to an external URL through a tool call.',
    result: 'Untrusted-content isolation, an egress allowlist and human approval for outbound actions.',
  }),
  awsCi: illustrative({
    slug: 'aws-ci-token-to-admin',
    title: 'From a leaked CI token to AWS admin',
    industry: 'Cloud / SaaS',
    summary: 'A long-lived CI credential in build logs plus an over-permissive deploy role allowed escalation to full account administrator.',
    result: 'OIDC short-lived credentials, least-privilege roles and permission boundaries.',
  }),
  puneOt: illustrative({
    slug: 'pune-manufacturing-network-domain-admin',
    title: 'Exposed RDP to domain admin at a Pune manufacturer',
    industry: 'Manufacturing',
    summary: 'An internet-facing RDP host with a reused password opened a flat network; Kerberoasting delivered domain admin within a day.',
    result: 'Remote access behind MFA VPN, IT/OT segmentation and tiered admin accounts.',
  }),
  checkout: illustrative({
    slug: 'ecommerce-checkout-price-manipulation',
    title: 'Negative quantities, positive refunds',
    industry: 'E-commerce',
    summary: 'The checkout trusted client-side prices and accepted negative line quantities, letting an attacker pay less than cost or trigger refunds.',
    result: 'Server-side price recomputation and order-integrity checks before payment capture.',
  }),
  edtechDpdp: illustrative({
    slug: 'edtech-dpdp-readiness',
    title: 'DPDP readiness for an EdTech handling children’s data',
    industry: 'EdTech',
    summary: 'Consent flows, data mapping and verifiable parental consent for a learning platform with users under 18.',
    result: 'A prioritised DPDP roadmap and consent flows redesigned before launch.',
  }),
} as const
