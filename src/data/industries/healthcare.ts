import type { IndustryContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const healthcare: IndustryContent = {
  path: '/industries/healthcare',
  keyword: 'healthcare cybersecurity',
  name: 'Healthcare',
  meta: {
    title: 'Healthcare Cybersecurity | Hospitals & Labs | Zenforce',
    description: 'Healthcare cybersecurity for hospitals, labs and health-tech: patient-data exposure, segmentation reviews, HIPAA and DPDP evidence and ransomware readiness.',
  },
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Industries · Healthcare',
    title: 'Healthcare cybersecurity that protects patients and uptime',
    highlight: 'patients and uptime',
    intro:
      'Hospitals, diagnostic labs and health-tech companies hold the most sensitive personal data there is, and run systems that cannot go down. Healthcare cybersecurity means finding where patient records leak, where ransomware could spread, and where medical and IT networks meet. We test those paths and give you evidence for DPDP, HIPAA and your partners.',
    facts: [
      { label: 'Top risks', value: 'Data exposure, ransomware' },
      { label: 'India', value: 'DPDP Act' },
      { label: 'US clients', value: 'HIPAA' },
      { label: 'Incidents', value: 'CERT-In 6-hour rule' },
    ],
  },
  overview: {
    title: 'Why healthcare cybersecurity is a hard problem',
    body: [
      'Healthcare combines high-value data with fragile infrastructure. Hospital information systems, lab and radiology systems, connected medical devices and patient apps often share flat networks, legacy operating systems and vendors with remote access. Ransomware operators know that downtime directly affects patient care, which raises the pressure to pay.',
      'Health-tech companies face a different version of the same problem. Telehealth, diagnostics and health-records platforms store reports, prescriptions and images in the cloud, frequently behind APIs and storage links that are easier to reach than intended. Many also serve US providers and must meet HIPAA business associate obligations.',
      'In India, the DPDP Act raises the stakes for any personal data breach, with penalties of up to ₹250 crore for failing to take reasonable security safeguards. CERT-In’s six-hour reporting rule applies to incidents across the sector.',
    ],
    glance: [
      { label: 'Hospitals', value: 'HIS, PACS, LIS, medical devices, flat networks' },
      { label: 'Health-tech', value: 'Patient apps, APIs, report storage, AI triage' },
      { label: 'Laws', value: 'DPDP, CERT-In; HIPAA for US work' },
      { label: 'Focus', value: 'Data exposure and ransomware blast radius' },
    ],
  },
  regulations: {
    title: 'Regulations that apply in healthcare',
    intro: 'Indian law for all; HIPAA when you work with US healthcare.',
    items: [
      reg.dpdp('Health and identity data of Indian patients must be protected with reasonable security safeguards; breaches intimated to the Board and patients.', 'Mandatory'),
      reg.certIn('Six-hour incident reporting and 180-day log retention in India.', 'Mandatory'),
      reg.hipaa('Applies via business associate agreements when you handle PHI for US covered entities.', 'If applicable'),
      reg.iso27001('Frequently requested by hospital groups, insurers and international partners.', 'Customer-driven'),
      reg.soc2('Common ask from US health-system customers of health-tech SaaS.', 'Customer-driven'),
    ],
  },
  attackPaths: {
    title: 'How attackers reach patient data',
    intro: 'Three paths we commonly find.',
    paths: [
      { title: 'Report links in public storage', steps: ['Trigger a verbose API error', 'Learn the storage bucket name', 'List and download patient reports'], impact: 'Exposure of patient reports' },
      { title: 'Vendor remote access to ransomware', steps: ['Compromise a vendor remote-access account', 'Move across a flat hospital network', 'Deploy ransomware to HIS and PACS'], impact: 'Clinical downtime' },
      { title: 'Patient app IDOR', steps: ['Log in as a patient', 'Change the appointment or report ID', 'View other patients’ records'], impact: 'Mass record exposure' },
    ],
  },
  priorities: {
    title: 'What to test first',
    intro: 'Highest-impact areas for hospitals and health-tech.',
    items: [
      { title: 'Patient-facing apps and APIs', body: 'Authorisation and report access.' },
      { title: 'Cloud storage of reports and images', body: 'Bucket permissions and link expiry.' },
      { title: 'Network segmentation', body: 'Medical device and clinical networks separated from corporate IT.' },
      { title: 'Remote access', body: 'Vendor VPNs and RDP with MFA.' },
      { title: 'Backups', body: 'Isolated, tested and protected from ransomware.' },
      { title: 'AI triage and chatbots', body: 'Data leakage and unsafe advice.' },
    ],
  },
  services: {
    title: 'Recommended services for healthcare',
    intro: 'Combine data-exposure testing with ransomware readiness.',
    items: [
      card(svc.web, 'Patient portals, telehealth and records platforms.'),
      card(svc.internal, 'Segmentation and ransomware paths inside hospitals.'),
      card(svc.cloud, 'Report storage and cloud identity.'),
      card({ href: '/compliance/hipaa', label: 'HIPAA compliance consultant' }, 'Risk analysis and safeguards for US work.'),
      card({ href: '/compliance/dpdp-act', label: 'DPDP Act readiness' }, 'Data mapping and safeguards for patient data.'),
      card(svc.llm, 'AI triage, scribe and chatbot testing.'),
    ],
  },
  caseStudy: cases.healthS3,
  faqs: [
    { question: 'Does HIPAA apply to Indian healthcare companies?', answer: 'Only when they handle protected health information for US covered entities or their business associates, usually under a business associate agreement.' },
    { question: 'Can you test hospital networks without disrupting care?', answer: 'Yes. We agree exclusions for clinical devices, test in maintenance windows and use non-disruptive techniques near critical systems.' },
    { question: 'What does the DPDP Act mean for hospitals?', answer: 'Hospitals are Data Fiduciaries for patient personal data and must implement reasonable security safeguards, handle breaches and respect patient rights under the Act and Rules.' },
    { question: 'Do you test medical devices?', answer: 'We assess network exposure and segmentation of devices. Device firmware testing is scoped separately with the manufacturer’s involvement.' },
  ],
  posts: [posts.awsPentest, posts.dpdpChecklist, posts.internalVsExternal],
  references: [
    { name: 'PIB — DPDP Rules notified', href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1' },
    { name: 'HHS — HIPAA Security Rule', href: 'https://www.hhs.gov/hipaa/for-professionals/security/index.html' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Keep patient data private and systems',
    highlight: 'running',
    suffix: '.',
    description: 'Tell us about your hospital, lab or platform. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/dpdp-act.ts (₹250 crore safeguards penalty),
 * hipaa.ts (business associates, Security Rule) and cert-in.ts (6-hour reporting, 180-day logs).
 */
