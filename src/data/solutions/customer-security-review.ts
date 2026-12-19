import type { SolutionContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'

export const customerSecurityReview: SolutionContent = {
  path: '/solutions/customer-security-review',
  keyword: 'customer security review',
  name: 'Passing a customer security review',
  meta: {
    title: 'Pass a Customer Security Review Faster | Zenforce',
    description: 'Pass a customer security review without stalling the deal: honest questionnaire answers backed by a recent pentest, a shareable summary and a plan for gaps.',
  },
  contactService: 'Web application pentest',
  hero: {
    eyebrow: 'Solutions · Customer security review',
    title: 'Pass the customer security review that is holding up your deal',
    highlight: 'holding up your deal',
    intro:
      'A customer security review usually arrives late in a deal: a 200-question spreadsheet, a request for your latest penetration test and a call with the buyer’s security team. We help you answer it honestly and quickly. We test what the buyer cares about, fix what matters, and give you evidence you can share, so the review confirms your answers instead of reopening them.',
    facts: [
      { label: 'Buyers ask for', value: 'Pentest, SOC 2, ISO 27001' },
      { label: 'Questionnaires', value: 'SIG, CAIQ, custom' },
      { label: 'Shareable', value: 'Executive summary' },
      { label: 'Typical', value: '2–6 weeks' },
    ],
  },
  visual: {
    today: ['A 200-row questionnaire due Friday', 'No pentest report from the last 12 months', '“We’ll get back to you” on half the answers'],
    after: ['Answers backed by dated evidence', 'Shareable report and retest letter', 'A credible plan for remaining gaps'],
    span: '2–6 weeks',
  },
  situation: {
    title: 'What a customer security review actually checks',
    body: [
      'Enterprise buyers, banks and regulated companies must assess the security of every vendor that touches their data. Their review normally has three parts: a security questionnaire (a standard one such as the SIG or CSA CAIQ, or the buyer’s own), a request for independent evidence such as a recent penetration test report, a SOC 2 report or an ISO 27001 certificate, and follow-up questions on anything that looks weak.',
      'Most reviews stall for the same reasons. The questionnaire asks about controls nobody has written down. The only pentest is two years old or covered a different product. Answers are optimistic, and the buyer’s team spots the gap between the answer and the evidence. Each round of questions adds a week to the deal.',
      'The fix is not better wording. It is evidence that matches the answers. A current, independent penetration test of the product the buyer will use, a shareable summary of the results and a dated retest letter answer more questions than any policy document, and they make the remaining gaps easier to discuss honestly.',
    ],
    glance: [
      { label: 'Most requested evidence', value: 'Pentest report from the last 12 months' },
      { label: 'Common questionnaires', value: 'SIG, CSA CAIQ, buyer-specific' },
      { label: 'Often also asked', value: 'SOC 2 report or ISO 27001 certificate' },
      { label: 'What we provide', value: 'Testing, evidence and answer support' },
    ],
  },
  signs: {
    title: 'Signs a customer security review will slow your deal',
    intro: 'The earlier you spot these, the less they cost.',
    items: [
      { title: 'Your last pentest is older than a year', body: 'Most buyers want a test from the last 12 months that covers the product they are buying.' },
      { title: 'Answers depend on one engineer', body: 'If only one person knows how backups, access reviews or encryption work, every questionnaire waits on them.' },
      { title: 'You cannot share your report', body: 'A detailed technical report is often too sensitive to send. Without a summary version, buyers wait for NDAs and redactions.' },
      { title: 'Policies exist only as intentions', body: 'Questions about incident response, access reviews or vendor management need written, dated processes.' },
      { title: 'Open findings from a past test', body: 'Buyers ask whether findings were fixed. A retest letter answers that in one line.' },
      { title: 'The buyer asks about SOC 2 or ISO 27001', body: 'If you have neither, you need a credible plan and timeline, not a vague “in progress”.' },
    ],
  },
  plan: {
    title: 'A customer security review plan, from questionnaire to signed deal',
    intro: 'Testing and questionnaire work run in parallel. Timelines depend on scope and how quickly your team can fix findings.',
    unit: 'Day',
    total: 30,
    phases: [
      { start: 0, end: 3, title: 'Triage the request', body: 'Read the questionnaire, list the evidence the buyer wants and spot answers that need proof.' },
      { start: 3, end: 12, title: 'Test the product', body: 'Manual penetration test of the application, API and cloud the buyer will use.' },
      { start: 10, end: 18, title: 'Fix what matters', body: 'Critical and high findings fixed first; we review fixes and help prioritise.' },
      { start: 18, end: 24, title: 'Retest and summarise', body: 'Retest, a retest letter and an executive summary you can share under NDA.' },
      { start: 18, end: 30, title: 'Answer and support', body: 'Help completing answers that match the evidence, and support on calls with the buyer’s security team.' },
    ],
  },
  deliverables: {
    title: 'Evidence you can send to the buyer',
    intro: 'Built to be shared, so you are not redacting a technical report the night before a call.',
    items: [
      { title: 'Executive summary', body: 'Scope, method, dates and results in a format buyers accept, without exploit detail.' },
      { title: 'Retest letter', body: 'Dated confirmation of which findings were fixed and verified.' },
      { title: 'Technical report', body: 'Full findings, proof and fixes for your engineers, shared with buyers only if you choose.' },
      { title: 'Evidence map', body: 'Which questionnaire answers each document supports, reusable for the next review.' },
    ],
  },
  services: {
    title: 'Services that help you pass customer reviews',
    intro: 'Pick based on what the buyer asked for.',
    items: [
      card(svc.web, 'The product the buyer will use, tested with a focus on tenant isolation and access control.'),
      card(svc.api, 'Public and partner APIs, often the first thing an integration-minded buyer asks about.'),
      card(svc.cloud, 'The infrastructure behind the product, for buyers who ask about hosting and access.'),
      card({ href: '/compliance/soc-2', label: 'SOC 2 readiness' }, 'If buyers keep asking for a SOC 2 report, readiness work for your CPA firm’s audit.'),
      card({ href: '/compliance/iso-27001', label: 'ISO 27001 certification readiness' }, 'For buyers in India, Europe and the Middle East who prefer ISO 27001.'),
      card(svc.vendor, 'If you are the buyer: assess your own vendors the way your customers assess you.'),
    ],
  },
  honesty:
    'We help you answer accurately, and we will not help write answers your evidence cannot support. If a buyer requires a SOC 2 report or an ISO 27001 certificate, it must come from a licensed CPA firm or an accredited certification body. We prepare you for that audit; we do not issue the report or the certificate.',
  caseStudy: cases.soc2,
  faqs: [
    { question: 'What does a customer security review usually ask for?', answer: 'A completed security questionnaire, a recent independent penetration test of the product, and often a SOC 2 report or ISO 27001 certificate. Follow-up questions focus on anything that looks weak or unclear.' },
    { question: 'Can we share the pentest report with customers?', answer: 'Yes. We provide an executive summary designed for sharing, plus a retest letter. The full technical report stays with your team unless you choose to share it under NDA.' },
    { question: 'Will you fill in the security questionnaire for us?', answer: 'We help you complete it and check that every answer matches your evidence. Your team must own the answers, because the buyer will hold you to them.' },
    { question: 'We do not have SOC 2 or ISO 27001. Can we still pass?', answer: 'Often, yes. Many buyers accept a recent pentest, documented controls and a credible plan towards certification. Some require the report or certificate; we tell you early if that is the case.' },
    { question: 'How quickly can you start?', answer: 'Scoping usually takes a day. Testing can often start within a week, depending on scope and access.' },
  ],
  posts: [posts.socVsIso, posts.whatIsVapt],
  references: [
    { name: 'AICPA — SOC 2 overview', href: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2' },
    { name: 'ISO — ISO/IEC 27001', href: 'https://www.iso.org/standard/27001' },
    { name: 'Cloud Security Alliance — STAR program and CAIQ', href: 'https://cloudsecurityalliance.org/star' },
    { name: 'Shared Assessments — SIG questionnaire', href: 'https://sharedassessments.org/sig/' },
  ],
  cta: {
    title: 'Send us the',
    highlight: 'questionnaire',
    suffix: '.',
    description: 'Share what the buyer asked for and your deadline. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - AICPA SOC 2, ISO/IEC 27001, CSA STAR/CAIQ and Shared Assessments SIG: links above.
 */
