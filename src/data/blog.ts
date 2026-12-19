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
    slug: 'ai-security',
    name: 'AI security',
    icon: 'brain',
    accent: '#FF2E2E',
    seoTitle: 'AI Security Blog: LLM & Chatbot Testing | Kunal Namdas',
    description:
      'AI security blog on testing LLM apps, chatbots, RAG and agents: the OWASP LLM Top 10, prompt injection and a practical pentest methodology for AI.',
    h1: 'AI security blog: how LLM apps break, and how to test them',
    intro:
      'My AI security blog covers prompt injection, data leakage and excessive agency in real LLM products, and how to test for them.',
    faqs: [
      {
        question: 'Do these AI security posts apply to products built on hosted models?',
        answer:
          'Yes. Most risks, such as prompt injection, data leakage and excessive agency, come from how your application uses the model, not from who hosts it.',
      },
      {
        question: 'Which framework do the posts follow?',
        answer:
          'Mainly the OWASP Top 10 for LLM Applications (2025), with references to MITRE ATLAS and NIST guidance where relevant.',
      },
    ],
  },
  {
    slug: 'red-teaming',
    name: 'Red teaming',
    icon: 'target',
    accent: '#B91C1C',
    seoTitle: 'Red Teaming Blog: AD & Adversary Simulation | Kunal Namdas',
    description:
      'Red teaming blog on adversary simulation: Active Directory attack paths, Kerberos and AD CS abuse, lateral movement and detections, mapped to MITRE ATT&CK.',
    h1: 'Red teaming blog: attack paths, and how defenders see them',
    intro:
      'My red teaming blog follows real attack paths through Active Directory, identity and cloud, and the detections that would have caught each step.',
    faqs: [
      {
        question: 'Are the techniques in these red teaming posts safe to try?',
        answer:
          'Only in environments you own or have written authorisation to test. Posts explain techniques so defenders can detect and prevent them; they leave out weaponised tooling.',
      },
      {
        question: 'Which framework do these posts map to?',
        answer:
          'MITRE ATT&CK. Each technique is listed with its ATT&CK ID so you can match it to your own detection coverage.',
      },
    ],
  },
  {
    slug: 'vapt-pentesting',
    name: 'Pentesting',
    icon: 'target',
    accent: '#E10600',
    seoTitle: 'Penetration Testing Blog: VAPT Guides | Kunal Namdas',
    description:
      'Penetration testing blog with practical VAPT guides: what testing covers, API and network checklists, and how to read and act on a pentest report.',
    h1: 'Penetration testing blog: VAPT, explained by testers',
    intro:
      'Guides from my penetration testing blog on what VAPT covers, how testers work through APIs and networks, and how to turn findings into fixes.',
    faqs: [
      {
        question: 'Are these penetration testing guides written by testers?',
        answer:
          'Yes. Posts are written by Kunal Namdas from hands-on engagements and cite public standards such as OWASP, NIST and PTES wherever a claim depends on them.',
      },
      {
        question: 'Can I use the checklists in these posts for my own testing?',
        answer:
          'Yes. They are written to be practical. For an independent test with a report you can show customers or auditors, an independent tester is still needed.',
      },
    ],
  },
  {
    slug: 'cloud-security',
    name: 'Cloud security',
    icon: 'cloud',
    accent: '#DC2626',
    seoTitle: 'Cloud Security Blog: AWS, Azure & GCP',
    description:
      'Cloud security blog on AWS, Azure and GCP: what you may test, how attackers escalate through IAM, and the fixes that close the most attack paths.',
    h1: 'Cloud security blog: attack paths and fixes for AWS, Azure and GCP',
    intro:
      'My cloud security blog explains provider testing rules, IAM escalation and the guardrails that keep growing cloud estates safe.',
    faqs: [
      {
        question: 'Which cloud providers do these posts cover?',
        answer: 'AWS most often, plus Microsoft Azure and Google Cloud where their rules or services differ.',
      },
      {
        question: 'Do provider testing rules change?',
        answer:
          'Yes. Providers update their penetration testing policies, so each post links to the official page and you should check it before testing.',
      },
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

/** The only author on this site. */
export const kunalAuthor: Author = {
  slug: 'kunal-namdas',
  name: site.name,
  kind: 'person',
  role: site.jobTitle,
  bio: 'Kunal Namdas is an offensive security specialist focused on AI and LLM application security: prompt injection, agent and tool abuse, RAG and MCP security, alongside red teaming and web, API, network and cloud penetration testing. Every post cites its sources and is updated when standards change.',
  certifications: site.certifications.map((c) => c.name),
  linkedin: site.socials.linkedin ?? undefined,
}

/** Kept for older imports. */
export const teamAuthor = kunalAuthor

export const authors: Author[] = [kunalAuthor]

const authorBySlug = new Map(authors.map((a) => [a.slug, a]))
export function getAuthor(slug: string): Author | undefined {
  return authorBySlug.get(slug)
}

/** Published post slugs. Order is irrelevant; listings sort by date. */
export const blogSlugs = [
  'what-is-vapt',
  'owasp-top-10-for-llm-applications',
  'how-to-pentest-an-ai-chatbot',
  'api-penetration-testing-checklist',
  'internal-vs-external-network-penetration-testing',
  'cloud-penetration-testing-aws',
  'prompt-injection-examples',
  'mcp-security-risks',
  'rag-security-best-practices',
  'active-directory-attack-paths',
  'bola-vs-idor',
] as const

/** Tag → URL slug */
export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
