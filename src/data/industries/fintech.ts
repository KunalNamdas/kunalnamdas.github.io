import type { IndustryContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const fintech: IndustryContent = {
  path: '/industries/fintech',
  keyword: 'fintech cybersecurity',
  name: 'Fintech',
  meta: {
    title: 'Fintech Cybersecurity | API & App Pentesting | Zenforce',
    description: 'Fintech cybersecurity for lending, payments and wealth apps: API and mobile pentesting, RBI partner and PCI DSS evidence, and DPDP-ready data protection.',
  },
  contactService: 'API pentest',
  hero: {
    eyebrow: 'Industries · Fintech',
    title: 'Fintech cybersecurity for products that move money',
    highlight: 'move money',
    intro:
      'Fintech cybersecurity is mostly API security. Lending, payments, wallets and wealth apps expose dozens of endpoints that decide who sees which account, loan or KYC file. We test them the way fraudsters and attackers do, and turn the results into evidence for your bank partners, RBI-regulated lenders, PCI DSS assessors and DPDP obligations.',
    facts: [
      { label: 'Top risk', value: 'Broken object-level authorisation' },
      { label: 'Regulators', value: 'RBI (direct or via partners)' },
      { label: 'Card data', value: 'PCI DSS v4.0.1' },
      { label: 'Personal data', value: 'DPDP Act' },
    ],
  },
  overview: {
    title: 'Why fintech cybersecurity is different',
    body: [
      'Fintechs sit between customers and regulated money. A lending app works with an NBFC or bank; a payments startup connects to acquirers and card networks; a wealth app routes orders to brokers. Each partner has its own regulator and passes security requirements down through contracts, due-diligence questionnaires and audit rights. That means your security posture is judged not just by attackers but by every partner’s compliance team.',
      'The technical risk is concentrated in APIs and mobile apps. Many serious fintech breaches come from authorisation flaws: changing a loan ID, account number or document reference and getting someone else’s data. Business-logic issues follow closely, such as replaying a cashback, racing a withdrawal or skipping a KYC step. Automated scanners rarely find any of these; they need testers who understand the product flow.',
      'Data is the other pressure point. KYC documents, bank statements, credit reports and transaction histories are exactly what the DPDP Act expects you to protect with reasonable security safeguards, and exactly what attackers sell. Leaks also tend to surface publicly, which turns a security incident into a trust problem with customers and partners at once.',
    ],
    glance: [
      { label: 'Common stack', value: 'Mobile apps, REST/GraphQL APIs, cloud, third-party KYC and payment APIs' },
      { label: 'Main threat', value: 'Account takeover, data exposure, fraud via logic flaws' },
      { label: 'Evidence buyers', value: 'Bank/NBFC partners, acquirers, investors' },
      { label: 'Testing cadence', value: 'Before major releases and at least annually' },
    ],
  },
  regulations: {
    title: 'Regulations and frameworks fintechs face',
    intro: 'Which apply depends on your licence, partners and data. These are the most common.',
    items: [
      reg.rbi('Applies directly to regulated entities and, through outsourcing and partner oversight, to the fintechs that work with them. VA every six months and PT every 12 months for critical customer-facing systems.', 'Sector rule'),
      reg.pci('If card data touches your systems, PCI DSS applies, with quarterly external scans, annual penetration tests and payment-page script controls.', 'If applicable'),
      reg.dpdp('Personal and financial data of Indian users must be protected with reasonable security safeguards; breaches must be intimated to the Board and affected people.', 'Mandatory'),
      reg.certIn('Report specified cyber incidents within 6 hours and keep ICT logs for 180 days in India.', 'Mandatory'),
      reg.soc2('Expected by enterprise and international partners, especially for B2B fintech infrastructure.', 'Customer-driven'),
      reg.iso27001('Frequently requested by banks and NBFCs in vendor due diligence.', 'Customer-driven'),
    ],
  },
  attackPaths: {
    title: 'How attackers go after fintech platforms',
    intro: 'Three paths we test on almost every fintech engagement.',
    paths: [
      { title: 'BOLA in a loan API', steps: ['Log in as a normal borrower', 'Change the loan or document ID in an API call', 'Download another borrower’s KYC and statements'], impact: 'Mass exposure of KYC data and DPDP breach' },
      { title: 'Business-logic fraud', steps: ['Intercept the cashback or referral flow', 'Replay or race the credit request', 'Withdraw unearned balance'], impact: 'Direct financial loss at scale' },
      { title: 'Partner API key abuse', steps: ['Extract a key from the mobile app', 'Call partner KYC or bureau APIs directly', 'Run lookups on arbitrary people'], impact: 'Partner contract breach and regulatory scrutiny' },
    ],
  },
  priorities: {
    title: 'What fintechs should test first',
    intro: 'Ordered by where we find the most serious issues.',
    items: [
      { title: 'Authorisation on every API', body: 'Object, function and property-level checks across all roles.' },
      { title: 'Money-moving flows', body: 'Payments, withdrawals, cashbacks and refunds tested for logic abuse and race conditions.' },
      { title: 'Mobile app secrets', body: 'Hard-coded keys, certificate pinning and local data storage.' },
      { title: 'KYC document storage', body: 'Direct object URLs, bucket permissions and link expiry.' },
      { title: 'Cloud identity', body: 'CI/CD credentials and over-permissive roles.' },
      { title: 'Partner integrations', body: 'Webhooks, callbacks and shared secrets with banks and PSPs.' },
    ],
  },
  services: {
    title: 'Recommended services for fintech',
    intro: 'Usually combined into one engagement with a single report.',
    items: [
      card(svc.api, 'BOLA, mass assignment and logic testing of lending, payment and wallet APIs.'),
      card(svc.mobile, 'Android and iOS testing for secrets, storage and API abuse.'),
      card(svc.cloud, 'AWS, Azure or GCP privilege escalation and data exposure.'),
      card(svc.vapt, 'Combined VAPT across apps, APIs and infrastructure for partner evidence.'),
      card({ href: '/compliance/pci-dss', label: 'PCI DSS readiness' }, 'Scope reduction, segmentation tests and v4 evidence.'),
      card({ href: '/compliance/dpdp-act', label: 'DPDP Act readiness' }, 'Data mapping, safeguards and breach readiness.'),
    ],
  },
  caseStudy: cases.lendingBola,
  faqs: [
    { question: 'What security testing do bank and NBFC partners expect from fintechs?', answer: 'Typically recent VAPT reports covering apps, APIs and infrastructure, evidence that findings were fixed, and often ISO 27001 or SOC 2. RBI holds regulated entities responsible for outsourced activities, so partners pass these expectations down.' },
    { question: 'Is PCI DSS mandatory for a fintech?', answer: 'Only if card data is stored, processed or transmitted by your systems, or your systems can affect its security. Using a hosted gateway reduces scope but rarely removes it entirely.' },
    { question: 'How often should a fintech run penetration tests?', answer: 'Before major releases and at least annually. Where you support a regulated entity’s critical systems, align with RBI’s six-monthly VA and annual PT cadence.' },
    { question: 'Do you test business-logic fraud scenarios?', answer: 'Yes. Payment, cashback, referral and withdrawal flows are tested manually for replay, race conditions and step-skipping.' },
    { question: 'Can you test in production?', answer: 'We prefer a production-like staging environment. Where production testing is needed, we agree safe limits and test accounts in writing.' },
  ],
  posts: [posts.apiChecklist, posts.pciV4, posts.dpdpChecklist],
  references: [
    { name: 'RBI — Master Direction on IT Governance (2023)', href: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562' },
    { name: 'PCI SSC — Document Library', href: 'https://www.pcisecuritystandards.org/document_library/' },
    { name: 'PIB — DPDP Rules notified', href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
    { name: 'OWASP — API Security Top 10 (2023)', href: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/' },
  ],
  cta: {
    title: 'Find the API flaw before a',
    highlight: 'fraudster',
    suffix: ' does.',
    description: 'Tell us about your app, APIs and partners. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - RBI MD RBI/2023-24/107: VA 6-monthly, PT annually; outsourcing oversight. https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562
 * - PCI DSS v4.0.1 (11.3.2 quarterly ASV scans, 11.4 penetration testing, 6.4.3 payment page scripts). https://www.pcisecuritystandards.org/document_library/
 * - DPDP Act 2023 s.8(5), 8(6); DPDP Rules 2025 (PIB). https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014
 * - CERT-In Directions 28.04.2022: 6-hour reporting, 180-day logs. https://www.cert-in.org.in/Directions70B.jsp
 * - OWASP API Security Top 10 2023 (API1 BOLA). https://owasp.org/API-Security/editions/2023/en/0x11-t10/
 */
