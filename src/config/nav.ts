/**
 * Navigation structure: header mega-menu, mobile menu and footer columns.
 * Labels are descriptive (internal-link anchors matter for SEO).
 * Only built routes are linked (see config/routes.ts).
 */

export type NavIcon =
  | 'radar'
  | 'api'
  | 'mobile'
  | 'network'
  | 'cloud'
  | 'code'
  | 'target'
  | 'shield'
  | 'brain'
  | 'agent'
  | 'database'
  | 'scale'
  | 'doc'
  | 'flag'
  | 'building'
  | 'book'
  | 'tool'
  | 'pin'
  | 'users'

export type NavLink = {
  label: string
  href: string
  description?: string
  badge?: string
  icon?: NavIcon
}

export type NavGroup = { title: string; links: NavLink[] }

export type NavFeature = {
  eyebrow: string
  title: string
  body: string
  href: string
  cta: string
}

export type MegaMenu = {
  label: string
  href: string // hub page (also the mobile accordion's "View all")
  groups: NavGroup[]
  feature?: NavFeature
}

export const mainNav: MegaMenu[] = [
  {
    label: 'AI Security',
    href: '/ai-security',
    groups: [
      {
        title: 'AI & LLM security',
        links: [
          {
            label: 'LLM penetration testing',
            href: '/ai-security/llm-penetration-testing',
            description: 'Mapped to OWASP LLM Top 10',
            badge: 'Core',
            icon: 'brain',
          },
          {
            label: 'AI red teaming',
            href: '/ai-security/ai-red-teaming',
            description: 'Jailbreaks, guardrail bypass, exfiltration',
            icon: 'target',
          },
          {
            label: 'Agentic AI & MCP security',
            href: '/ai-security/agentic-ai-mcp-security',
            description: 'Tools, agents, MCP servers',
            icon: 'agent',
          },
          {
            label: 'RAG security',
            href: '/ai-security/rag-security',
            description: 'Retrieval, vector stores, tenancy',
            icon: 'database',
          },
        ],
      },
    ],
    feature: {
      eyebrow: 'Interactive',
      title: 'Prompt Injection Playground',
      body: 'Watch a chatbot get manipulated, then switch on the fix. Fully simulated, runs in your browser.',
      href: '/ai-security#playground',
      cta: 'Try the playground',
    },
  },
  {
    label: 'Offensive Security',
    href: '/cybersecurity',
    groups: [
      {
        title: 'Penetration testing',
        links: [
          {
            label: 'Penetration testing',
            href: '/cybersecurity/penetration-testing',
            description: 'Manual-first testing',
            icon: 'target',
          },
          {
            label: 'Web application',
            href: '/cybersecurity/penetration-testing/web-application',
            description: 'Business logic, auth, injection',
            icon: 'code',
          },
          {
            label: 'API',
            href: '/cybersecurity/penetration-testing/api',
            description: 'BOLA, BFLA, JWT, rate limits',
            icon: 'api',
          },
          {
            label: 'Mobile application',
            href: '/cybersecurity/penetration-testing/mobile-application',
            description: 'Android & iOS',
            icon: 'mobile',
          },
          {
            label: 'Network',
            href: '/cybersecurity/penetration-testing/network',
            description: 'Internal & external',
            icon: 'network',
          },
          {
            label: 'Cloud',
            href: '/cybersecurity/penetration-testing/cloud',
            description: 'AWS, Azure, GCP',
            icon: 'cloud',
          },
        ],
      },
      {
        title: 'Adversary simulation & assessments',
        links: [
          {
            label: 'Red teaming',
            href: '/cybersecurity/red-teaming',
            description: 'AD, cloud, external, objective-based',
            icon: 'target',
          },
          {
            label: 'VAPT',
            href: '/cybersecurity/vapt',
            description: 'Vulnerability assessment + pentest',
            icon: 'radar',
          },
          {
            label: 'Vulnerability assessment',
            href: '/cybersecurity/vulnerability-assessment',
            icon: 'radar',
          },
          {
            label: 'Cloud security assessment',
            href: '/cybersecurity/cloud-security-assessment',
            icon: 'cloud',
          },
          { label: 'Secure code review', href: '/cybersecurity/secure-code-review', icon: 'code' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Sample report',
      title: 'See what a report looks like',
      body: 'A full pentest report for a fictional fintech, from executive summary to retest.',
      href: '/resources/sample-security-report',
      cta: 'View sample report',
    },
  },
  {
    label: 'Research',
    href: '/research',
    groups: [
      {
        title: 'Learn',
        links: [
          {
            label: 'Research hub',
            href: '/research',
            description: 'AI security research first',
            icon: 'brain',
          },
          {
            label: 'Case studies',
            href: '/case-studies',
            description: 'Sanitized attack chains',
            icon: 'doc',
          },
          { label: 'Blog', href: '/blog', icon: 'book' },
          {
            label: 'Field notes',
            href: '/resources/field-notes',
            description: 'Breach analyses',
            icon: 'flag',
          },
          { label: 'Glossary', href: '/glossary', icon: 'book' },
        ],
      },
      {
        title: 'Use',
        links: [
          {
            label: 'Open-source projects',
            href: '/projects',
            description: 'Attack maps & tools on GitHub',
            icon: 'code',
          },
          { label: 'Sample security report', href: '/resources/sample-security-report', icon: 'doc' },
          { label: 'Security checklists', href: '/resources/security-checklists', icon: 'doc' },
        ],
      },
    ],
  },
  {
    label: 'About',
    href: '/about',
    groups: [
      {
        title: 'Kunal Namdas',
        links: [
          { label: 'About me', href: '/about', icon: 'users' },
          { label: 'Experience & skills', href: '/experience', icon: 'shield' },
          { label: 'Projects', href: '/projects', icon: 'code' },
          { label: 'Methodology', href: '/methodology', icon: 'radar' },
          { label: 'Contact', href: '/contact', icon: 'pin' },
        ],
      },
    ],
  },
]

export const footerNav: NavGroup[] = [
  {
    title: 'AI Security',
    links: [
      { label: 'AI & LLM security', href: '/ai-security' },
      { label: 'LLM penetration testing', href: '/ai-security/llm-penetration-testing' },
      { label: 'AI red teaming', href: '/ai-security/ai-red-teaming' },
      { label: 'Agentic AI & MCP', href: '/ai-security/agentic-ai-mcp-security' },
      { label: 'RAG security', href: '/ai-security/rag-security' },
    ],
  },
  {
    title: 'Offensive Security',
    links: [
      { label: 'Penetration testing', href: '/cybersecurity/penetration-testing' },
      { label: 'Web app pentest', href: '/cybersecurity/penetration-testing/web-application' },
      { label: 'API pentest', href: '/cybersecurity/penetration-testing/api' },
      { label: 'Network pentest', href: '/cybersecurity/penetration-testing/network' },
      { label: 'Cloud pentest', href: '/cybersecurity/penetration-testing/cloud' },
      { label: 'Red teaming', href: '/cybersecurity/red-teaming' },
    ],
  },
  {
    title: 'Research',
    links: [
      { label: 'Research hub', href: '/research' },
      { label: 'Case studies', href: '/case-studies' },
      { label: 'Blog', href: '/blog' },
      { label: 'Field notes', href: '/resources/field-notes' },
      { label: 'Sample report', href: '/resources/sample-security-report' },
      { label: 'Checklists', href: '/resources/security-checklists' },
      { label: 'Glossary', href: '/glossary' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'About me', href: '/about' },
      { label: 'Experience & skills', href: '/experience' },
      { label: 'Projects', href: '/projects' },
      { label: 'Methodology', href: '/methodology' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export const legalNav: NavLink[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Responsible disclosure', href: '/responsible-disclosure' },
  { label: 'Sitemap', href: '/sitemap' },
]
