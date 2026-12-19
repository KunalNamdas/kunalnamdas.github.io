import type { IndustryContent } from '../landing-types'
import { posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const governmentPsu: IndustryContent = {
  path: '/industries/government-psu',
  keyword: 'government cybersecurity audit',
  name: 'Government & PSU',
  meta: {
    title: 'Government Cybersecurity Audit Readiness | PSU | Zenforce',
    description: 'Government cybersecurity audit readiness for departments and PSUs: CERT-In audit-policy alignment, citizen portal VAPT, log retention and incident reporting.',
  },
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Industries · Government & PSU',
    title: 'Government cybersecurity audit readiness, done properly',
    highlight: 'done properly',
    intro:
      'Government departments and PSUs run citizen-facing portals, payment and benefit systems, and critical operations that attackers target constantly. A government cybersecurity audit is expected regularly under CERT-In’s audit policy guidelines, often by empanelled auditors. We prepare your systems and teams, test them in depth, and close gaps before the formal audit.',
    facts: [
      { label: 'Audit policy', value: 'CERT-In, July 2025' },
      { label: 'Frequency', value: 'At least annual' },
      { label: 'Reporting', value: '6 hours to CERT-In' },
      { label: 'CII', value: 'NCIIPC' },
    ],
  },
  overview: {
    title: 'What a government cybersecurity audit has to cover',
    body: [
      'Public-sector systems serve millions of citizens and are high-profile targets for defacement, data theft and disruption. Many were built by different vendors over many years, hosted across government data centres and cloud, and maintained under contracts that change hands. Knowing exactly what is exposed is often the first challenge.',
      'CERT-In’s Directions of April 2022 apply to government organisations: six-hour incident reporting, 180-day log retention in India and clock synchronisation. CERT-In’s Comprehensive Cyber Security Audit Policy Guidelines, issued in July 2025, set expectations for planning and running audits at least once a year by CERT-In empanelled auditing organisations. Systems designated as critical information infrastructure also fall under NCIIPC’s remit under Section 70A of the IT Act.',
      'Our role is readiness and pre-audit testing: finding and fixing issues before the empanelled audit, improving logging and incident processes, and helping vendors deliver secure systems. We say clearly when an audit must be done by an empanelled organisation.',
    ],
    glance: [
      { label: 'Systems', value: 'Citizen portals, payment and benefit systems, internal apps' },
      { label: 'Rules', value: 'CERT-In Directions and audit guidelines; NCIIPC for CII' },
      { label: 'Auditors', value: 'CERT-In empanelled for formal audits' },
      { label: 'Our role', value: 'Readiness, pre-audit VAPT, remediation support' },
    ],
  },
  regulations: {
    title: 'Rules that apply to government and PSUs',
    intro: 'National directions and audit policy.',
    items: [
      reg.certIn('Six-hour incident reporting, 180-day log retention and annual audits by empanelled organisations under the 2025 audit guidelines.', 'Mandatory'),
      reg.nciipc('National nodal agency for protection of critical information infrastructure under Section 70A of the IT Act.', 'If applicable'),
      reg.dpdp('Citizen personal data processed by government and PSUs falls under the Act, subject to exemptions notified for the State.', 'Mandatory'),
      reg.iso27001('Common baseline for PSUs and government data centres.', 'Voluntary'),
    ],
  },
  attackPaths: {
    title: 'How attackers target public-sector systems',
    intro: 'What we test before your formal audit.',
    paths: [
      { title: 'Citizen portal IDOR', steps: ['Register as a citizen', 'Change the application ID in a request', 'Download others’ certificates and documents'], impact: 'Citizen data exposure' },
      { title: 'Forgotten subdomain', steps: ['Enumerate subdomains', 'Find an old staging portal', 'Exploit an unpatched CMS'], impact: 'Defacement and pivot' },
      { title: 'Vendor admin panel', steps: ['Find an exposed admin login', 'Use default vendor credentials', 'Change records or publish content'], impact: 'Integrity and reputational damage' },
    ],
  },
  priorities: {
    title: 'What to test first',
    intro: 'For departments and PSUs preparing for audit.',
    items: [
      { title: 'Asset discovery', body: 'All domains, subdomains and hosted applications.' },
      { title: 'Citizen-facing portals', body: 'Authorisation, uploads and payments.' },
      { title: 'Admin and CMS panels', body: 'Exposure, credentials and patching.' },
      { title: 'Logging and time sync', body: 'CERT-In requirements across systems.' },
      { title: 'Vendor-built applications', body: 'Security acceptance before go-live.' },
      { title: 'Internal networks', body: 'Office networks and privileged access.' },
    ],
  },
  services: {
    title: 'Recommended services',
    intro: 'Pre-audit testing and readiness.',
    items: [
      card(svc.web, 'Citizen portal and application testing.'),
      card(svc.external, 'Asset discovery and perimeter testing.'),
      card(svc.internal, 'Office network and AD testing.'),
      card({ href: '/compliance/cert-in', label: 'CERT-In compliance' }, 'Logging, reporting and audit readiness.'),
      card(svc.code, 'Secure code review of vendor-delivered applications.'),
      card(svc.vciso, 'Security leadership support for departments.'),
    ],
  },
  faqs: [
    { question: 'Are you CERT-In empanelled?', answer: 'We do not claim empanelment unless it is listed on our credentials page. Where a formal audit must be done by an empanelled organisation, we prepare you and coordinate with your chosen auditor.' },
    { question: 'How often must government systems be audited?', answer: 'CERT-In’s July 2025 audit policy guidelines expect comprehensive audits at least once a year by empanelled auditing organisations, with more frequent testing for critical systems.' },
    { question: 'Do you work with system integrators?', answer: 'Yes. We test vendor-built systems before go-live and support remediation with the vendor.' },
    { question: 'Can you work on-site?', answer: 'Yes, in Pune and elsewhere in India on request, subject to your security clearance processes.' },
  ],
  posts: [posts.whatIsVapt, posts.vaptCost, posts.internalVsExternal],
  references: [
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
    { name: 'CERT-In — Comprehensive Cyber Security Audit Policy Guidelines', href: 'https://www.cert-in.org.in/PDF/Comprehensive_Cyber_Security_Audit_Policy_Guidelines.pdf' },
    { name: 'NCIIPC', href: 'https://nciipc.gov.in/' },
  ],
  cta: {
    title: 'Walk into your next audit',
    highlight: 'prepared',
    suffix: '.',
    description: 'Tell us about your systems and audit timeline. You get a readiness plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - CERT-In Directions 28.04.2022 (applies to government organisations). https://www.cert-in.org.in/Directions70B.jsp
 * - CERT-In Comprehensive Cyber Security Audit Policy Guidelines CISG-2025-02 (25 July 2025): annual audits by
 *   empanelled organisations. https://www.cert-in.org.in/PDF/Comprehensive_Cyber_Security_Audit_Policy_Guidelines.pdf
 * - NCIIPC: national nodal agency for CII under s.70A IT Act. https://nciipc.gov.in/
 * - DPDP Act s.17 permits exemptions for State instrumentalities by notification (stated generically).
 */
