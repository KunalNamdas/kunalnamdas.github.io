import type { IconName } from '@/components/ui/Icon'
import { site } from '@/config/site'
import type { blogCategorySlugs } from '@/content/schema'

/**
 * Blog taxonomy and authors. Client-safe (no fs): category pages, cards and
 * the OG cover route read from here; post content lives in src/content/blog.
 */

export type BlogCategorySlug = (typeof blogCategorySlugs)[number]

export type BlogCategory = {
  slug: BlogCategorySlug
  name: string
  icon: IconName
  /** Cover gradient accent (hex), one per category so covers differ at a glance */
  accent: string
  seoTitle: string
  description: string
  h1: string
  intro: string
  faqs: { question: string; answer: string }[]
}

export const blogCategories: BlogCategory[] = [
  {
    slug: 'vapt-pentesting',
    name: 'VAPT & pentesting',
    icon: 'target',
    accent: '#E10600',
    seoTitle: 'Penetration Testing Blog: VAPT Guides | Zenforce',
    description: 'Penetration testing blog with practical VAPT guides: what testing covers, API and network checklists, and how to read and act on a pentest report.',
    h1: 'Penetration testing blog: VAPT, explained by testers',
    intro: 'Guides from our penetration testing blog on what VAPT covers, how testers work through APIs and networks, and how to turn findings into fixes.',
    faqs: [
      { question: 'Are these penetration testing guides written by testers?', answer: 'Yes. Posts are written by the people who run our engagements and cite public standards such as OWASP, NIST and PTES wherever a claim depends on them.' },
      { question: 'Can I use the checklists in these posts for my own testing?', answer: 'Yes. They are written to be practical. For an independent test with a report you can show customers or auditors, an outside team is still needed.' },
    ],
  },
  {
    slug: 'ai-security',
    name: 'AI security',
    icon: 'brain',
    accent: '#FF2E2E',
    seoTitle: 'AI Security Blog: LLM & Chatbot Testing | Zenforce',
    description: 'AI security blog on testing LLM apps, chatbots, RAG and agents: the OWASP LLM Top 10, prompt injection and a practical pentest methodology for AI.',
    h1: 'AI security blog: how LLM apps break, and how to test them',
    intro: 'Our AI security blog covers prompt injection, data leakage and excessive agency in real LLM products, and how to test for them.',
    faqs: [
      { question: 'Do these AI security posts apply to products built on hosted models?', answer: 'Yes. Most risks, such as prompt injection, data leakage and excessive agency, come from how your application uses the model, not from who hosts it.' },
      { question: 'Which framework do the posts follow?', answer: 'Mainly the OWASP Top 10 for LLM Applications (2025), with references to MITRE ATLAS and NIST guidance where relevant.' },
    ],
  },
  {
    slug: 'compliance',
    name: 'Compliance',
    icon: 'scale',
    accent: '#B91C1C',
    seoTitle: 'Compliance Blog: ISO 27001, SOC 2, DPDP | Zenforce',
    description: 'Compliance blog for Indian teams: ISO 27001 certification steps, SOC 2 versus ISO, DPDP Act checklists and PCI DSS v4, written by practitioners.',
    h1: 'Compliance blog: ISO 27001, SOC 2, DPDP and PCI DSS in practice',
    intro: 'Practical posts from our compliance blog on choosing frameworks, preparing for audits and meeting Indian rules such as the DPDP Act.',
    faqs: [
      { question: 'Are these compliance posts legal advice?', answer: 'No. They explain standards and regulations in practical terms and link to official sources. Confirm your obligations with the regulator or a legal adviser.' },
      { question: 'Does Zenforce issue certificates or SOC reports?', answer: 'No. Certificates come from accredited certification bodies and SOC reports from licensed CPA firms. We help teams prepare and provide testing evidence.' },
    ],
  },
  {
    slug: 'cloud-security',
    name: 'Cloud security',
    icon: 'cloud',
    accent: '#DC2626',
    seoTitle: 'Cloud Security Blog: AWS, Azure & GCP | Zenforce',
    description: 'Cloud security blog on AWS, Azure and GCP: what you may test, how attackers escalate through IAM, and the fixes that close the most attack paths.',
    h1: 'Cloud security blog: attack paths and fixes for AWS, Azure and GCP',
    intro: 'Our cloud security blog explains provider testing rules, IAM escalation and the guardrails that keep growing cloud estates safe.',
    faqs: [
      { question: 'Which cloud providers do these posts cover?', answer: 'AWS most often, plus Microsoft Azure and Google Cloud where their rules or services differ.' },
      { question: 'Do provider testing rules change?', answer: 'Yes. Providers update their penetration testing policies, so each post links to the official page and you should check it before testing.' },
    ],
  },
  {
    slug: 'buyer-guides',
    name: 'Buyer guides',
    icon: 'book',
    accent: '#991B1B',
    seoTitle: 'Security Buyer Guides: VAPT Cost & Vendors | Zenforce',
    description: 'Security buyer guides for Indian companies: what drives VAPT cost, how to compare quotes and how to choose a testing partner you can trust with access.',
    h1: 'Security buyer guides: pricing, vendors and what to ask',
    intro: 'Security buyer guides on VAPT cost, comparing vendors and the questions that separate careful testers from scanner resellers.',
    faqs: [
      { question: 'Do these buyer guides recommend specific vendors?', answer: 'No. They explain what to look for and what to ask, so you can compare any provider, including us, on the same terms.' },
      { question: 'Why are there no price lists in the cost guide?', answer: 'Prices depend on scope, and published figures are rarely comparable. We explain what drives effort and point to our estimator, which shows testing days rather than invented prices.' },
    ],
  },
]

const categoryBySlug = new Map(blogCategories.map((c) => [c.slug, c]))
export function getCategory(slug: string): BlogCategory | undefined {
  return categoryBySlug.get(slug as BlogCategorySlug)
}

export type Author = {
  slug: string
  name: string
  /** Person when a real team member is configured; the team fallback is an Organization */
  kind: 'person' | 'organization'
  role: string
  bio: string
  certifications: string[]
  linkedin?: string
  photo?: string
}

/**
 * Fallback author used until real team members are added to site.team with
 * isAuthor: true. It deliberately lists no names or certifications (spec §6).
 */
export const teamAuthor: Author = {
  slug: 'zenforce-team',
  name: 'Zenforce Security Team',
  kind: 'organization',
  role: 'Offensive security and compliance team, Pune',
  bio: 'Posts are written by the people who run Zenforce engagements: penetration testers and compliance consultants working on web, API, cloud, network and AI systems for teams in India and abroad. Every post cites its sources, and we update posts when standards or regulations change.',
  certifications: [],
}

export const authors: Author[] = [
  ...site.team
    .filter((m) => m.isAuthor && m.slug)
    .map((m): Author => ({ slug: m.slug!, name: m.name, kind: 'person', role: m.role, bio: m.bio, certifications: m.certifications, linkedin: m.linkedin, photo: m.photo })),
  teamAuthor,
]

const authorBySlug = new Map(authors.map((a) => [a.slug, a]))
export function getAuthor(slug: string): Author | undefined {
  return authorBySlug.get(slug)
}

/** Published post slugs. Order is irrelevant; listings sort by date. */
export const blogSlugs = [
  'vapt-cost-in-india',
  'what-is-vapt',
  'how-to-choose-a-vapt-company-in-pune',
  'owasp-top-10-for-llm-applications',
  'how-to-pentest-an-ai-chatbot',
  'api-penetration-testing-checklist',
  'iso-27001-certification-process-india',
  'soc-1-vs-soc-2-vs-iso-27001',
  'dpdp-act-compliance-checklist',
  'pci-dss-v4-requirements-india',
  'internal-vs-external-network-penetration-testing',
  'cloud-penetration-testing-aws',
] as const

/** Tag → URL slug */
export function tagSlug(tag: string): string {
  return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
