import type { SolutionContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'

export const cloudSecurity: SolutionContent = {
  path: '/solutions/cloud-security',
  keyword: 'cloud security for startups',
  name: 'Scaling in the cloud',
  meta: {
    title: 'Cloud Security for Startups: AWS, Azure & GCP | Zenforce',
    description: 'Cloud security for startups that are scaling fast: least-privilege IAM, safer CI/CD, guarded secrets and tested defences on AWS, Azure and GCP, with a retest.',
  },
  contactService: 'Cloud pentest',
  hero: {
    eyebrow: 'Solutions · Scaling in the cloud',
    title: 'Cloud security for startups that outgrew their first cloud account',
    highlight: 'outgrew their first cloud account',
    intro:
      'Cloud security for startups gets hard at the moment growth gets easy. The account that one engineer set up now holds production, staging and three years of experiments. Everyone has admin, deploy keys never expire and nobody is sure which buckets are public. We find the paths an attacker would use, fix the ones that matter first, and set guardrails so the next year of growth does not undo the work.',
    facts: [
      { label: 'Clouds', value: 'AWS, Azure, GCP' },
      { label: 'Top risk', value: 'Over-broad access' },
      { label: 'Focus', value: 'IAM, CI/CD, secrets' },
      { label: 'Approach', value: 'Assess, test, retest' },
    ],
  },
  visual: {
    today: ['Every engineer has admin', 'Long-lived keys in CI and laptops', 'Production and experiments in one account'],
    after: ['Least-privilege roles with owners', 'Short-lived credentials for deploys', 'Guardrails that block the risky defaults'],
    span: '≈ 6 weeks',
  },
  situation: {
    title: 'Where cloud security for startups usually breaks',
    body: [
      'Cloud providers secure the platform; you secure everything you build and configure on it. That split is easy to accept and hard to live up to while shipping weekly. Early shortcuts stick: an admin policy “just for now”, a deploy key pasted into CI, a storage bucket made public for one demo. Each is harmless until someone outside finds it.',
      'Breaches in fast-growing cloud estates rarely need clever exploits. They chain small things: a credential leaked in build logs, a role that can create other roles, a database snapshot shared too widely. Scanners list hundreds of individual warnings. The useful question is which of them connect into a path from the internet to your customer data.',
      'We answer that question with a configuration review and a penetration test of the account, then help you fix the few changes that break the most paths. Guardrails such as organisation policies, permission boundaries and short-lived CI credentials keep the result from eroding as the team grows.',
    ],
    glance: [
      { label: 'Reviews', value: 'Identity and access, network, storage, logging' },
      { label: 'Tests', value: 'Privilege escalation and lateral movement paths' },
      { label: 'Pipelines', value: 'CI/CD credentials and deploy roles' },
      { label: 'Result', value: 'Prioritised fixes plus guardrails' },
    ],
  },
  signs: {
    title: 'Signs your cloud has outgrown its setup',
    intro: 'Typical of teams between seed and Series B, and of older estates that grew without a plan.',
    items: [
      { title: 'Most people have admin access', body: 'Convenient for shipping, and the reason one stolen laptop can become a full account takeover.' },
      { title: 'Long-lived access keys', body: 'Keys in CI variables, scripts and laptops that never rotate are the most common cloud breach starting point.' },
      { title: 'One account for everything', body: 'Production next to staging and experiments means a mistake anywhere can reach customer data.' },
      { title: 'Thousands of scanner findings', body: 'Security tooling reports everything, so nothing gets fixed. You need the short list that matters.' },
      { title: 'Logging switched on, never read', body: 'Audit logs exist but nobody would notice a new admin user created at 3 a.m.' },
      { title: 'Customers asking about your cloud', body: 'Security reviews ask about encryption, access control and monitoring in your hosting environment.' },
    ],
  },
  plan: {
    title: 'A six-week cloud security plan for growing teams',
    intro: 'Read-only access first, so nothing changes in production until you decide it should.',
    unit: 'Week',
    total: 6,
    phases: [
      { start: 0, end: 1, title: 'Access and inventory', body: 'Read-only roles, an inventory of accounts, identities and exposed services.' },
      { start: 1, end: 3, title: 'Configuration review', body: 'Identity, network, storage and logging checked against CIS Benchmarks and your own needs.' },
      { start: 2, end: 4, title: 'Attack-path testing', body: 'From leaked credentials and exposed services to privilege escalation and data access.' },
      { start: 4, end: 5, title: 'Fix and guardrails', body: 'Help with the highest-impact fixes and with policies that prevent the same mistakes.' },
      { start: 5, end: 6, title: 'Retest', body: 'Verify the fixes and confirm the attack paths are closed.' },
    ],
  },
  deliverables: {
    title: 'What your team gets',
    intro: 'Short enough to act on, detailed enough to hand to engineers.',
    items: [
      { title: 'Attack-path report', body: 'How an attacker would get from the internet to your data, step by step, with evidence.' },
      { title: 'Prioritised fix list', body: 'The few changes that close the most paths, with infrastructure-as-code examples where useful.' },
      { title: 'Guardrail plan', body: 'Organisation policies, permission boundaries and CI credential changes to stop regressions.' },
      { title: 'Retest letter', body: 'Dated confirmation that fixes were verified, for customers and auditors.' },
    ],
  },
  services: {
    title: 'Cloud services we combine',
    intro: 'Most growing teams need a review and a test, not one or the other.',
    items: [
      card(svc.cloudAssess, 'Configuration and posture review across accounts, with noise removed.'),
      card(svc.cloud, 'Hands-on testing of privilege escalation and data access paths.'),
      card(svc.code, 'Review of infrastructure-as-code and deployment pipelines.'),
      card(svc.external, 'Everything your cloud exposes to the internet, tested from outside.'),
      card(svc.vciso, 'Ongoing ownership of cloud security decisions as you grow.'),
    ],
  },
  honesty:
    'Your cloud provider is responsible for the security of its platform; you are responsible for how you configure and use it. We test only within each provider’s published penetration testing policy, and only accounts you own or are authorised to have tested.',
  caseStudy: cases.awsCi,
  faqs: [
    { question: 'What does cloud security for startups involve?', answer: 'Tightening who can do what in your cloud accounts, removing long-lived credentials, separating production from everything else, and making sure you would notice an intruder. Testing shows which gaps an attacker could actually chain.' },
    { question: 'Do we need permission from AWS, Azure or Google to test?', answer: 'Each provider publishes a penetration testing policy. Most common services can be tested without prior approval within those rules; we confirm the current policy before every engagement.' },
    { question: 'Will testing affect production?', answer: 'The review uses read-only access. Active tests are agreed in advance, scheduled and avoid destructive actions.' },
    { question: 'We already have a cloud security tool. Why test?', answer: 'Posture tools list individual misconfigurations. A test shows which of them connect into a real attack path, which is what tells you what to fix first.' },
    { question: 'Do you support multi-cloud?', answer: 'Yes. We work across AWS, Azure and GCP, and with Kubernetes running on any of them.' },
  ],
  posts: [posts.awsPentest, posts.internalVsExternal],
  references: [
    { name: 'AWS — Shared responsibility model', href: 'https://aws.amazon.com/compliance/shared-responsibility-model/' },
    { name: 'AWS — Penetration testing policy', href: 'https://aws.amazon.com/security/penetration-testing/' },
    { name: 'Microsoft — Cloud penetration testing rules of engagement', href: 'https://www.microsoft.com/en-us/msrc/pentest-rules-of-engagement' },
    { name: 'CIS — CIS Benchmarks', href: 'https://www.cisecurity.org/cis-benchmarks' },
  ],
  cta: {
    title: 'Grow without growing your',
    highlight: 'attack surface',
    suffix: '.',
    description: 'Tell us which clouds and how many accounts. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): AWS shared responsibility model and penetration testing policy,
 * Microsoft cloud penetration testing rules of engagement, CIS Benchmarks (links above).
 */
