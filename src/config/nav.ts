/**
 * Navigation structure: header mega-menu, mobile menu and footer columns.
 * Labels are descriptive (internal-link anchors matter for SEO).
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
    label: 'Services',
    href: '/cybersecurity',
    groups: [
      {
        title: 'Penetration testing',
        links: [
          { label: 'Penetration testing', href: '/cybersecurity/penetration-testing', description: 'Manual-first testing hub', icon: 'target' },
          { label: 'Web application', href: '/cybersecurity/penetration-testing/web-application', description: 'Business logic, auth, injection', icon: 'code' },
          { label: 'API', href: '/cybersecurity/penetration-testing/api', description: 'BOLA, auth flows, rate limits', icon: 'api' },
          { label: 'Mobile application', href: '/cybersecurity/penetration-testing/mobile-application', description: 'Android & iOS', icon: 'mobile' },
          { label: 'Network', href: '/cybersecurity/penetration-testing/network', description: 'Internal & external', icon: 'network' },
          { label: 'Cloud', href: '/cybersecurity/penetration-testing/cloud', description: 'AWS, Azure, GCP', icon: 'cloud' },
        ],
      },
      {
        title: 'Assessments',
        links: [
          { label: 'VAPT', href: '/cybersecurity/vapt', description: 'Vulnerability assessment + pentest', icon: 'radar' },
          { label: 'Vulnerability assessment', href: '/cybersecurity/vulnerability-assessment', icon: 'radar' },
          { label: 'Cloud security assessment', href: '/cybersecurity/cloud-security-assessment', icon: 'cloud' },
          { label: 'Red teaming', href: '/cybersecurity/red-teaming', icon: 'target' },
          { label: 'Secure code review', href: '/cybersecurity/secure-code-review', icon: 'code' },
          { label: 'Virtual CISO', href: '/cybersecurity/virtual-ciso', icon: 'shield' },
        ],
      },
      {
        title: 'By challenge',
        links: [
          { label: 'Launching a product', href: '/solutions/pre-launch-security' },
          { label: 'Passing a customer security review', href: '/solutions/customer-security-review' },
          { label: 'Getting audit-ready', href: '/solutions/compliance-readiness' },
          { label: 'Scaling in the cloud', href: '/solutions/cloud-security' },
          { label: 'Building security leadership', href: '/solutions/security-leadership' },
          { label: 'Securing payments', href: '/solutions/payment-security' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Sample report',
      title: 'See what you get',
      body: 'A full VAPT report for a fictional fintech, from executive summary to retest.',
      href: '/resources/sample-security-report',
      cta: 'View sample report',
    },
  },
  {
    label: 'AI Security',
    href: '/ai-security',
    groups: [
      {
        title: 'AI & LLM security',
        links: [
          { label: 'LLM penetration testing', href: '/ai-security/llm-penetration-testing', description: 'Mapped to OWASP LLM Top 10', badge: 'Most requested', icon: 'brain' },
          { label: 'AI red teaming', href: '/ai-security/ai-red-teaming', description: 'Jailbreaks, guardrail bypass', icon: 'target' },
          { label: 'Agentic AI & MCP security', href: '/ai-security/agentic-ai-mcp-security', description: 'Tools, agents, MCP servers', icon: 'agent' },
          { label: 'RAG security', href: '/ai-security/rag-security', description: 'Retrieval, vectors, tenancy', icon: 'database' },
          { label: 'AI governance', href: '/ai-security/ai-governance', description: 'ISO 42001, NIST AI RMF, EU AI Act', icon: 'scale' },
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
    label: 'Compliance',
    href: '/compliance',
    groups: [
      {
        title: 'Standards & audits',
        links: [
          { label: 'ISO 27001:2022', href: '/compliance/iso-27001' },
          { label: 'SOC 1', href: '/compliance/soc-1' },
          { label: 'SOC 2', href: '/compliance/soc-2' },
          { label: 'HIPAA', href: '/compliance/hipaa' },
          { label: 'PCI DSS v4.x', href: '/compliance/pci-dss' },
          { label: 'GDPR', href: '/compliance/gdpr' },
          { label: 'ISO 42001', href: '/compliance/iso-42001' },
          { label: 'NIST CSF 2.0', href: '/compliance/nist-csf' },
        ],
      },
      {
        title: 'India regulations',
        links: [
          { label: 'DPDP Act 2023', href: '/compliance/dpdp-act' },
          { label: 'CERT-In directions', href: '/compliance/cert-in' },
          { label: 'SEBI CSCRF', href: '/compliance/sebi-cscrf' },
          { label: 'RBI cybersecurity', href: '/compliance/rbi' },
          { label: 'IRDAI', href: '/compliance/irdai' },
        ],
      },
      {
        title: 'Advisory',
        links: [
          { label: 'Gap assessment', href: '/compliance/gap-assessment' },
          { label: 'Vendor risk assessment', href: '/compliance/vendor-risk-assessment' },
          { label: 'Framework Finder', href: '/tools/framework-finder', badge: 'Tool' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Readiness, not rubber stamps',
      title: 'We get you audit-ready',
      body: 'Certification is issued by accredited bodies and SOC reports by licensed CPA firms. We prepare you and stay with you through the audit.',
      href: '/compliance',
      cta: 'Explore compliance',
    },
  },
  {
    label: 'Industries',
    href: '/industries',
    groups: [
      {
        title: 'Industries',
        links: [
          { label: 'Fintech', href: '/industries/fintech' },
          { label: 'Banking & NBFC', href: '/industries/banking-nbfc' },
          { label: 'SaaS', href: '/industries/saas' },
          { label: 'Healthcare', href: '/industries/healthcare' },
          { label: 'Stockbrokers & AMCs', href: '/industries/stockbrokers-amcs' },
          { label: 'E-commerce', href: '/industries/e-commerce' },
          { label: 'Insurance', href: '/industries/insurance' },
          { label: 'EdTech', href: '/industries/edtech' },
          { label: 'Manufacturing & OT', href: '/industries/manufacturing-ot' },
          { label: 'Government & PSU', href: '/industries/government-psu' },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    href: '/resources',
    groups: [
      {
        title: 'Learn',
        links: [
          { label: 'Case studies', href: '/case-studies', icon: 'doc' },
          { label: 'Blog', href: '/blog', icon: 'book' },
          { label: 'Field notes', href: '/resources/field-notes', description: 'Breach analyses', icon: 'flag' },
          { label: 'Glossary', href: '/glossary', icon: 'book' },
        ],
      },
      {
        title: 'Download & use',
        links: [
          { label: 'Sample security report', href: '/resources/sample-security-report', icon: 'doc' },
          { label: 'Security checklists', href: '/resources/security-checklists', icon: 'doc' },
          { label: 'VAPT cost estimator', href: '/tools/vapt-cost-estimator', icon: 'tool' },
          { label: 'Framework Finder', href: '/tools/framework-finder', icon: 'tool' },
        ],
      },
    ],
  },
  {
    label: 'Company',
    href: '/company/about',
    groups: [
      {
        title: 'Company',
        links: [
          { label: 'About Zenforce', href: '/company/about', icon: 'users' },
          { label: 'Methodology', href: '/company/methodology', icon: 'radar' },
          { label: 'Trust & data handling', href: '/company/trust', icon: 'shield' },
          { label: 'Pricing', href: '/pricing', icon: 'tool' },
          { label: 'Careers', href: '/careers', icon: 'users' },
          { label: 'Partners', href: '/partners', icon: 'building' },
          { label: 'Contact', href: '/contact', icon: 'pin' },
        ],
      },
      {
        title: 'Locations',
        links: [
          { label: 'Pune (head office)', href: '/locations/pune', icon: 'pin' },
          { label: 'India', href: '/in', icon: 'pin' },
          { label: 'UAE', href: '/locations/uae', icon: 'pin' },
          { label: 'USA', href: '/locations/usa', icon: 'pin' },
          { label: 'Australia', href: '/locations/australia', icon: 'pin' },
          { label: 'United Kingdom', href: '/locations/uk', icon: 'pin' },
          { label: 'Singapore', href: '/locations/singapore', icon: 'pin' },
        ],
      },
    ],
  },
]

export const footerNav: NavGroup[] = [
  {
    title: 'Services',
    links: [
      { label: 'VAPT services', href: '/cybersecurity/vapt' },
      { label: 'Penetration testing', href: '/cybersecurity/penetration-testing' },
      { label: 'Web app pentest', href: '/cybersecurity/penetration-testing/web-application' },
      { label: 'API pentest', href: '/cybersecurity/penetration-testing/api' },
      { label: 'Mobile app pentest', href: '/cybersecurity/penetration-testing/mobile-application' },
      { label: 'Network pentest', href: '/cybersecurity/penetration-testing/network' },
      { label: 'Cloud pentest', href: '/cybersecurity/penetration-testing/cloud' },
      { label: 'Red teaming', href: '/cybersecurity/red-teaming' },
      { label: 'Virtual CISO', href: '/cybersecurity/virtual-ciso' },
    ],
  },
  {
    title: 'AI Security',
    links: [
      { label: 'AI & LLM security', href: '/ai-security' },
      { label: 'LLM penetration testing', href: '/ai-security/llm-penetration-testing' },
      { label: 'AI red teaming', href: '/ai-security/ai-red-teaming' },
      { label: 'Agentic AI & MCP', href: '/ai-security/agentic-ai-mcp-security' },
      { label: 'RAG security', href: '/ai-security/rag-security' },
      { label: 'AI governance', href: '/ai-security/ai-governance' },
    ],
  },
  {
    title: 'Compliance',
    links: [
      { label: 'ISO 27001', href: '/compliance/iso-27001' },
      { label: 'SOC 2', href: '/compliance/soc-2' },
      { label: 'DPDP Act', href: '/compliance/dpdp-act' },
      { label: 'PCI DSS', href: '/compliance/pci-dss' },
      { label: 'CERT-In', href: '/compliance/cert-in' },
      { label: 'SEBI CSCRF', href: '/compliance/sebi-cscrf' },
      { label: 'RBI', href: '/compliance/rbi' },
      { label: 'HIPAA', href: '/compliance/hipaa' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Fintech', href: '/industries/fintech' },
      { label: 'Banking & NBFC', href: '/industries/banking-nbfc' },
      { label: 'SaaS', href: '/industries/saas' },
      { label: 'Healthcare', href: '/industries/healthcare' },
      { label: 'E-commerce', href: '/industries/e-commerce' },
      { label: 'Manufacturing & OT', href: '/industries/manufacturing-ot' },
    ],
  },
  {
    title: 'Locations',
    links: [
      { label: 'Pune', href: '/locations/pune' },
      { label: 'Mumbai', href: '/locations/mumbai' },
      { label: 'Bengaluru', href: '/locations/bengaluru' },
      { label: 'Delhi NCR', href: '/locations/delhi-ncr' },
      { label: 'UAE', href: '/locations/uae' },
      { label: 'USA', href: '/locations/usa' },
      { label: 'UK', href: '/locations/uk' },
      { label: 'Australia', href: '/locations/australia' },
      { label: 'Singapore', href: '/locations/singapore' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Case studies', href: '/case-studies' },
      { label: 'Blog', href: '/blog' },
      { label: 'Sample report', href: '/resources/sample-security-report' },
      { label: 'Checklists', href: '/resources/security-checklists' },
      { label: 'Field notes', href: '/resources/field-notes' },
      { label: 'Glossary', href: '/glossary' },
      { label: 'VAPT cost estimator', href: '/tools/vapt-cost-estimator' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/company/about' },
      { label: 'Methodology', href: '/company/methodology' },
      { label: 'Trust', href: '/company/trust' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Careers', href: '/careers' },
      { label: 'Partners', href: '/partners' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export const legalNav: NavLink[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Responsible disclosure', href: '/responsible-disclosure' },
  { label: 'Sitemap', href: '/sitemap' },
]
