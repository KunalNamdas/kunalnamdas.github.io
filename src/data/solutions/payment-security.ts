import type { SolutionContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'

export const paymentSecurity: SolutionContent = {
  path: '/solutions/payment-security',
  keyword: 'payment security testing',
  name: 'Securing payments',
  meta: {
    title: 'Payment Security Testing for Fintech & Commerce | Zenforce',
    description: 'Payment security testing for checkouts, wallets, UPI flows and payment APIs: price tampering, refund abuse and webhook spoofing, plus PCI DSS-ready evidence.',
  },
  contactService: 'Web application pentest',
  hero: {
    eyebrow: 'Solutions · Securing payments',
    title: 'Payment security testing for every step where money moves',
    highlight: 'where money moves',
    intro:
      'Payment security testing looks for the ways money can move when it should not: a checkout that trusts the price sent by the browser, a refund that can be claimed twice, a payment webhook anyone can forge, a wallet balance that goes negative under a race condition. We test your payment flows the way a fraudster would, and produce evidence that also supports PCI DSS and your payment partners’ reviews.',
    facts: [
      { label: 'Covers', value: 'Checkout, wallets, UPI, APIs' },
      { label: 'Standard', value: 'PCI DSS v4.0.1' },
      { label: 'Focus', value: 'Business logic' },
      { label: 'Card data', value: 'Scope reduction first' },
    ],
  },
  visual: {
    today: ['Prices and totals checked in the browser', 'Webhooks accepted without verifying the sender', 'Refunds and wallet credits never abuse-tested'],
    after: ['Totals recomputed on the server', 'Signed, verified payment callbacks', 'Race conditions and double-spend closed'],
    span: '≈ 3 weeks',
  },
  situation: {
    title: 'Why payment security testing is mostly about logic',
    body: [
      'Most payment fraud against applications does not break encryption or steal card numbers. It abuses logic. The client sends a price and the server believes it. A coupon applies twice when two requests arrive together. A refund is issued for an order that was never paid. A payment status callback from the gateway is accepted without checking that it came from the gateway. Each of these looks like a normal request to a scanner.',
      'The rules in India also shape what you should hold. Since 1 October 2022, the RBI has not allowed merchants and payment intermediaries other than card issuers and networks to store actual card data; card-on-file payments use tokens instead. Payment aggregators work under RBI directions that include security and fraud-risk requirements, and partners will ask for testing evidence before they integrate with you.',
      'If card data does pass through your systems, PCI DSS applies, and its Requirement 11 calls for penetration testing at least once every 12 months and after significant changes. The best way to make that cheaper is to keep card data out of your systems. We test both: the logic that moves money, and the boundaries that keep card data in the right place.',
    ],
    glance: [
      { label: 'Logic tests', value: 'Price, quantity, coupons, refunds, wallets' },
      { label: 'Integration tests', value: 'Gateway callbacks, webhooks, UPI status checks' },
      { label: 'Concurrency', value: 'Race conditions and double-spend' },
      { label: 'Compliance', value: 'Evidence for PCI DSS Requirement 11' },
    ],
  },
  signs: {
    title: 'Signs your payment flows need testing',
    intro: 'Each of these is a pattern we see in real payment code.',
    items: [
      { title: 'The browser sends the amount', body: 'If the client tells the server what to charge, an attacker can choose the price.' },
      { title: 'Callbacks are trusted by default', body: 'Payment status updates that are not verified with a signature or a server-side status check can be forged.' },
      { title: 'Wallets, credits or cashback', body: 'Stored value invites double-spend attempts, negative balances and race conditions.' },
      { title: 'Refunds and cancellations are automated', body: 'Automation that is faster than your checks becomes a way to withdraw money.' },
      { title: 'Card data touches your servers', body: 'Every system that sees card data falls into PCI DSS scope and needs testing.' },
      { title: 'A payment partner asked for a report', body: 'Gateways, banks and acquirers often require recent testing evidence before going live.' },
    ],
  },
  plan: {
    title: 'A payment security testing plan in three weeks',
    intro: 'For one checkout or wallet flow and its APIs. Larger platforms and PCI DSS scopes take longer.',
    unit: 'Day',
    total: 21,
    phases: [
      { start: 0, end: 2, title: 'Map the money flows', body: 'Every path where value is created, moved or refunded, and where card data travels.' },
      { start: 2, end: 10, title: 'Abuse testing', body: 'Price and quantity tampering, coupon and refund abuse, callback forgery and race conditions in a test environment.' },
      { start: 9, end: 11, title: 'Report and walkthrough', body: 'Findings with proof of impact, in rupees where we can show it, and fixes.' },
      { start: 11, end: 18, title: 'Fix window', body: 'Your team fixes; we review server-side validation and callback verification changes.' },
      { start: 18, end: 21, title: 'Retest', body: 'Verify every fix and issue a retest letter for partners and assessors.' },
    ],
  },
  deliverables: {
    title: 'What payment teams receive',
    intro: 'Useful to engineering, risk and compliance at the same time.',
    items: [
      { title: 'Money-flow map', body: 'A diagram of where value and card data move, and which controls protect each step.' },
      { title: 'Technical report', body: 'Each finding with steps to reproduce, financial impact and a specific fix.' },
      { title: 'Retest letter', body: 'Dated confirmation of fixed and verified findings for partners and auditors.' },
      { title: 'PCI DSS evidence', body: 'Where in scope, test documentation aligned with Requirement 11.4.' },
    ],
  },
  services: {
    title: 'Services for payment security',
    intro: 'Combined around your payment architecture.',
    items: [
      card(svc.web, 'Checkout, cart and account flows, with a focus on business logic.'),
      card(svc.api, 'Payment, wallet and refund APIs, including partner integrations.'),
      card(svc.mobile, 'Payment flows inside Android and iOS apps, including UPI intents.'),
      card({ href: '/compliance/pci-dss', label: 'PCI DSS readiness' }, 'Scope reduction, segmentation testing and evidence for your QSA.'),
      card({ href: '/compliance/rbi', label: 'RBI cyber security audit readiness' }, 'For regulated entities working under RBI directions.'),
      card(svc.code, 'Source review of payment and ledger code, where logic errors hide.'),
    ],
  },
  honesty:
    'PCI DSS compliance is validated by a Qualified Security Assessor or through a Self-Assessment Questionnaire, as your acquirer or the card brands require. We are not a QSA; our testing and readiness work produces evidence for that assessment. We test payment flows only in environments and accounts you authorise, using test instruments, never real customers’ money.',
  caseStudy: cases.checkout,
  faqs: [
    { question: 'What does payment security testing cover?', answer: 'Every flow where value is created, moved or refunded: checkout, coupons, wallets, refunds, payouts and the callbacks from your payment gateway, plus the systems that handle card data if any.' },
    { question: 'Do you test with real payments?', answer: 'No. We use the gateway’s test mode or sandbox and test instruments. Where a production check is needed, it is agreed in writing and uses low-value transactions you control.' },
    { question: 'Does this make us PCI DSS compliant?', answer: 'No single test does. It provides penetration testing evidence for Requirement 11.4. Compliance is validated by a QSA or a self-assessment, depending on your role and volume.' },
    { question: 'We use a payment gateway. Are we still at risk?', answer: 'Yes. The gateway protects card data, but your application decides what to charge, when to mark an order paid and when to refund. Those decisions are where most payment fraud happens.' },
    { question: 'Can you test UPI integrations?', answer: 'Yes. We test how your app and server handle UPI payment requests, status checks and callbacks from your payment service provider, within the sandbox your provider offers.' },
  ],
  posts: [posts.pciV4, posts.apiChecklist],
  references: [
    { name: 'PCI SSC — Document Library (PCI DSS v4.0.1)', href: 'https://www.pcisecuritystandards.org/document_library/' },
    { name: 'RBI — Restriction on storage of actual card data (card-on-file)', href: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12363&Mode=0' },
    { name: 'RBI — Regulation of Payment Aggregators Directions, 2025', href: 'https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896' },
    { name: 'OWASP — Web Security Testing Guide (business logic testing)', href: 'https://owasp.org/www-project-web-security-testing-guide/' },
  ],
  cta: {
    title: 'Test the flows where',
    highlight: 'money moves',
    suffix: '.',
    description: 'Tell us about your checkout, wallet or payment APIs. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - RBI circular on restriction on storage of actual card data (CoF), effective 1 October 2022:
 *   https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12363&Mode=0
 * - RBI (Regulation of Payment Aggregators) Directions, 2025, issued 15 September 2025, with a chapter on security,
 *   fraud prevention and risk management: https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896
 * - PCI DSS v4.0.1 Requirement 11.4: see src/data/compliance/pci-dss.ts
 */
