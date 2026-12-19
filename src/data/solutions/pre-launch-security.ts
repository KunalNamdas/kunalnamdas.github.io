import type { SolutionContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'

export const preLaunchSecurity: SolutionContent = {
  path: '/solutions/pre-launch-security',
  keyword: 'pre-launch security testing',
  name: 'Launching a product',
  meta: {
    title: 'Pre-Launch Security Testing for New Products | Zenforce',
    description: 'Pre-launch security testing for new web apps, APIs and mobile apps: find access-control, login and cloud gaps before customers do, then retest before go-live.',
  },
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Solutions · Launching a product',
    title: 'Pre-launch security testing that fits your release date',
    highlight: 'fits your release date',
    intro:
      'Pre-launch security testing finds the problems that are cheap to fix this week and expensive after launch: users who can read each other’s data, weak login and password-reset flows, admin panels on public URLs and cloud settings left open from development. We test the build you plan to ship, work around your release schedule and retest the fixes, so you go live knowing what was checked.',
    facts: [
      { label: 'Best timing', value: '2–4 weeks before launch' },
      { label: 'Scope', value: 'Web, API, mobile, cloud' },
      { label: 'Retest', value: 'Before go-live' },
      { label: 'Critical issues', value: 'Reported same day' },
    ],
  },
  visual: {
    today: ['Feature-complete, never tested by an outsider', 'Admin panel reachable from the internet', 'Debug settings still switched on'],
    after: ['Critical and high findings fixed', 'Retest letter dated before launch', 'Known risks written down and owned'],
    span: '≈ 3 weeks',
  },
  situation: {
    title: 'Why pre-launch security testing pays for itself',
    body: [
      'The weeks before a launch are when security problems are cheapest to fix. The code is fresh in everyone’s head, there are no customers whose data is at risk yet, and a breaking change to an API costs nothing because nobody depends on it. A month after launch the same fix needs a migration plan, customer communication and, if real data was exposed, a CERT-In report within six hours of noticing.',
      'New products fail in predictable ways. Access-control checks are written for the happy path and skipped on the export endpoint. Password reset tokens never expire. The staging database was copied to production with test accounts still active. None of this shows up in functional QA, because the product works exactly as designed for honest users. An attacker is not an honest user.',
      'A pre-launch test is also the first piece of evidence early customers ask for. A dated report and retest letter answer the “has this been tested?” question in the first sales call instead of the last one.',
    ],
    glance: [
      { label: 'Typical scope', value: 'One web app, its API and the cloud account behind it' },
      { label: 'Testing style', value: 'Grey-box with test accounts in every role' },
      { label: 'Fix window', value: 'About a week between report and retest' },
      { label: 'Evidence', value: 'Report, executive summary, retest letter' },
    ],
  },
  signs: {
    title: 'Signs you need a test before you launch',
    intro: 'If two or more of these are true, book the test before you set the launch date in stone.',
    items: [
      { title: 'Nobody outside the team has tried to break it', body: 'Developers test that features work. A pentester tests what happens when someone uses them in ways you did not plan for.' },
      { title: 'Users or tenants share one database', body: 'Every query that forgets a user or tenant filter is a data leak waiting for the first curious customer.' },
      { title: 'You built your own login or reset flow', body: 'Custom authentication is where we find the most serious launch-day issues: token reuse, missing rate limits and account takeover.' },
      { title: 'There is a mobile app talking to a public API', body: 'Anything the app can call, an attacker can call directly, without your app’s checks in the way.' },
      { title: 'Payments, KYC or health data are involved', body: 'Regulated data raises the cost of a mistake, and your partners will ask for proof of testing before they integrate.' },
      { title: 'An enterprise pilot is lined up', body: 'The pilot customer’s security team will ask for a recent pentest. Having one ready avoids a stalled start.' },
    ],
  },
  plan: {
    title: 'A pre-launch security testing plan that works backwards from launch day',
    intro: 'Three weeks is typical for one web application and its API. Larger scopes run testing streams in parallel rather than pushing the date.',
    unit: 'Day',
    total: 21,
    phases: [
      { start: 0, end: 2, title: 'Scope and access', body: 'Agree what ships, set up test accounts in each role and confirm the testing window and environment.' },
      { start: 2, end: 9, title: 'Manual testing', body: 'Access control, authentication, business logic, API and cloud configuration. Critical issues are reported the same day.' },
      { start: 8, end: 10, title: 'Report and walkthrough', body: 'Findings with proof, impact and fixes, walked through with the engineers who will fix them.' },
      { start: 10, end: 17, title: 'Fix window', body: 'Your team fixes; we answer questions and review proposed fixes on request.' },
      { start: 17, end: 21, title: 'Retest and launch letter', body: 'Every fixed finding is retested. You get a retest letter and a list of any accepted risks.' },
    ],
  },
  deliverables: {
    title: 'What you have on launch day',
    intro: 'Evidence for your own team, your board and the first customers who ask.',
    items: [
      { title: 'Technical report', body: 'Every finding with steps to reproduce, impact and a specific fix for your stack.' },
      { title: 'Executive summary', body: 'A short, shareable overview of scope, method and results for customers and investors.' },
      { title: 'Retest letter', body: 'Dated confirmation of which findings were fixed and verified before launch.' },
      { title: 'Launch risk register', body: 'Any issue you chose to accept, with an owner and a review date.' },
    ],
  },
  services: {
    title: 'Services used for pre-launch testing',
    intro: 'We combine these based on what you are launching.',
    items: [
      card(svc.web, 'Business logic, access control and authentication in the product your users see.'),
      card(svc.api, 'The API behind your app, tested directly against the OWASP API Top 10.'),
      card(svc.mobile, 'Android and iOS builds, local storage and the traffic between app and API.'),
      card(svc.cloud, 'The cloud account the product runs in, including CI/CD and secrets.'),
      card(svc.code, 'Source review of authentication and payment code where it matters most.'),
      card(svc.llm, 'If the product includes an AI assistant or agent, prompt injection and data leakage tests.'),
    ],
  },
  honesty:
    'A pre-launch test covers the build we tested, in the window we tested it. Code that ships after the retest is not covered by that evidence, so we recommend a short retest after any major change before launch, and a full test at least once a year after it.',
  caseStudy: cases.lendingBola,
  faqs: [
    { question: 'How long before launch should we book pre-launch security testing?', answer: 'Book two to four weeks before launch so there is time to test, fix and retest. Testing a near-final build works best; testing too early means retesting large parts again.' },
    { question: 'Can you test in staging instead of production?', answer: 'Yes, and before launch staging is usually the right place. It should match production in configuration, so we also check the production cloud settings that staging cannot show.' },
    { question: 'What if you find something critical a few days before launch?', answer: 'We report critical findings the same day, with a suggested fix. You decide whether to fix, delay the feature or launch with a documented and owned risk.' },
    { question: 'Is an automated scan enough before launch?', answer: 'A scan finds known misconfigurations and outdated components. It does not find one user reading another user’s data, which is the most common serious issue in new products. Manual testing does.' },
    { question: 'Do we need to share source code?', answer: 'No. Test accounts in each role and API documentation are enough. Source access for specific areas such as authentication helps us find more in the same time.' },
  ],
  posts: [posts.whatIsVapt, posts.apiChecklist],
  references: [
    { name: 'OWASP — Application Security Verification Standard (ASVS)', href: 'https://owasp.org/www-project-application-security-verification-standard/' },
    { name: 'OWASP — API Security Top 10 (2023)', href: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/' },
    { name: 'OWASP — Mobile Application Security (MASVS)', href: 'https://mas.owasp.org/MASVS/' },
    { name: 'CERT-In — Directions under section 70B (2022)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Launch with a',
    highlight: 'clean report',
    suffix: ', not a surprise.',
    description: 'Tell us what you are shipping and when. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - CERT-In Directions, 28 April 2022 (six-hour incident reporting): https://www.cert-in.org.in/Directions70B.jsp
 * - OWASP ASVS, API Security Top 10 2023, MASVS: links above.
 */
