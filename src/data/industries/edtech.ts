import type { IndustryContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const edtech: IndustryContent = {
  path: '/industries/edtech',
  keyword: 'edtech cybersecurity',
  name: 'EdTech',
  meta: {
    title: 'EdTech Cybersecurity | Student Data & DPDP | Zenforce',
    description: 'EdTech cybersecurity for learning platforms and school software: student data protection, DPDP children’s consent flows, exam integrity and app and API testing.',
  },
  contactService: 'Web application pentest',
  hero: {
    eyebrow: 'Industries · EdTech',
    title: 'EdTech cybersecurity built around children’s data',
    highlight: 'children’s data',
    intro:
      'EdTech platforms hold data about millions of students, many of them children, and the DPDP Act requires verifiable parental consent before processing it. EdTech cybersecurity means protecting that data, preventing exam and content abuse, and proving to schools, parents and regulators that your safeguards work. We test the apps, APIs and consent flows that matter.',
    facts: [
      { label: 'Key law', value: 'DPDP Act s.9' },
      { label: 'Users', value: 'Students & parents' },
      { label: 'Top risks', value: 'Data exposure, exam abuse' },
      { label: 'Buyers', value: 'Schools & universities' },
    ],
  },
  overview: {
    title: 'What makes EdTech cybersecurity different',
    body: [
      'EdTech mixes consumer-scale apps with institutional customers. A single platform may serve students, parents, teachers and school administrators, each with different access. Authorisation mistakes between those roles are the most common serious finding: a student seeing another student’s results, or a teacher account reaching another school’s data.',
      'The DPDP Act adds specific obligations for children’s data. Data Fiduciaries must obtain verifiable consent from a parent or lawful guardian before processing a child’s personal data and must not undertake tracking, behavioural monitoring or targeted advertising directed at children, subject to exemptions set in the Rules. Consent flows that can be bypassed are both a legal and a security issue.',
      'Integrity matters too. Online exams, certificates and paid content are targets for cheating, piracy and fraud. Schools and universities increasingly ask vendors for security testing evidence and ISO 27001 before adoption.',
    ],
    glance: [
      { label: 'Roles', value: 'Student, parent, teacher, school admin' },
      { label: 'Children’s data', value: 'Verifiable parental consent (DPDP s.9)' },
      { label: 'Integrity', value: 'Exams, certificates, paid content' },
      { label: 'Evidence', value: 'Pentest reports, ISO 27001' },
    ],
  },
  regulations: {
    title: 'Regulations for EdTech',
    intro: 'DPDP children’s data rules are the headline.',
    items: [
      reg.dpdp('Verifiable parental consent for children’s data, no tracking or targeted advertising at children (subject to exemptions), reasonable security safeguards.', 'Mandatory'),
      reg.certIn('Six-hour incident reporting and 180-day log retention in India.', 'Mandatory'),
      reg.iso27001('Increasingly requested by schools, universities and corporate learning buyers.', 'Customer-driven'),
      reg.gdpr('Applies if you serve learners in the EU or UK.', 'If applicable'),
    ],
  },
  attackPaths: {
    title: 'How EdTech platforms are abused',
    intro: 'Paths we test on learning platforms.',
    paths: [
      { title: 'Student record IDOR', steps: ['Log in as a student', 'Change the student ID in a results API', 'View other students’ marks and details'], impact: 'Children’s data exposure' },
      { title: 'Parental consent bypass', steps: ['Sign up as a minor', 'Skip or forge the consent step', 'Use the full platform without consent'], impact: 'DPDP non-compliance' },
      { title: 'Exam answer leakage', steps: ['Inspect exam API responses', 'Find answers sent to the client', 'Score full marks'], impact: 'Exam integrity failure' },
    ],
  },
  priorities: {
    title: 'What to test first',
    intro: 'For learning platforms and school software.',
    items: [
      { title: 'Role separation', body: 'Students, parents, teachers and admins across schools.' },
      { title: 'Consent and age gating', body: 'Bypass and forgery of parental consent.' },
      { title: 'Exam and assessment APIs', body: 'Answer leakage and result tampering.' },
      { title: 'Content protection', body: 'Paid video and material access controls.' },
      { title: 'Mobile apps', body: 'Local storage and API secrets.' },
      { title: 'AI tutors', body: 'Unsafe content and data leakage.' },
    ],
  },
  services: {
    title: 'Recommended services for EdTech',
    intro: 'Combine app testing with DPDP readiness.',
    items: [
      card(svc.web, 'Learning platform and school portal testing.'),
      card(svc.mobile, 'Student and parent apps.'),
      card(svc.api, 'Results, exam and content APIs.'),
      card({ href: '/compliance/dpdp-act', label: 'DPDP Act readiness' }, 'Children’s consent flows and safeguards.'),
      card(svc.llm, 'AI tutor and chatbot testing.'),
      card({ href: '/compliance/iso-27001', label: 'ISO 27001 certification readiness' }, 'Evidence for institutional buyers.'),
    ],
  },
  caseStudy: cases.edtechDpdp,
  faqs: [
    { question: 'What does the DPDP Act require for children’s data?', answer: 'Verifiable consent from a parent or lawful guardian before processing a child’s personal data, and no tracking, behavioural monitoring or targeted advertising directed at children, subject to exemptions in the Rules.' },
    { question: 'Who counts as a child under the DPDP Act?', answer: 'A person who has not completed 18 years of age.' },
    { question: 'Do schools ask EdTech vendors for security evidence?', answer: 'Increasingly yes: recent pentest reports, data protection terms and sometimes ISO 27001.' },
    { question: 'Can you test AI tutors?', answer: 'Yes, for prompt injection, unsafe content, data leakage and excessive agency.' },
  ],
  posts: [posts.dpdpChecklist, posts.apiChecklist, posts.pentestChatbot],
  references: [
    { name: 'PIB — DPDP Rules notified', href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1' },
    { name: 'PIB — DPDP Rules backgrounder', href: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Protect students and win school',
    highlight: 'trust',
    suffix: '.',
    description: 'Tell us about your platform and users. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - DPDP Act 2023 s.2(f) (child: under 18), s.9 (verifiable parental consent; no tracking/behavioural monitoring/
 *   targeted advertising directed at children; exemptions by notification). PIB DPDP Rules backgrounder (Nov 2025)
 *   summarises verifiable parental consent mechanisms.
 *   https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf
 * - CERT-In Directions 28.04.2022. https://www.cert-in.org.in/Directions70B.jsp
 */
