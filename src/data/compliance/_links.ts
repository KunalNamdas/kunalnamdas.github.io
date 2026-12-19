/** Service links reused across compliance, industry and location content. */
export const svc = {
  vapt: { href: '/cybersecurity/vapt', label: 'VAPT services' },
  pentest: { href: '/cybersecurity/penetration-testing', label: 'Penetration testing' },
  web: { href: '/cybersecurity/penetration-testing/web-application', label: 'Web application penetration testing' },
  api: { href: '/cybersecurity/penetration-testing/api', label: 'API penetration testing' },
  mobile: { href: '/cybersecurity/penetration-testing/mobile-application', label: 'Mobile app penetration testing' },
  network: { href: '/cybersecurity/penetration-testing/network', label: 'Network penetration testing' },
  internal: { href: '/cybersecurity/penetration-testing/network/internal', label: 'Internal network penetration testing' },
  external: { href: '/cybersecurity/penetration-testing/network/external', label: 'External network penetration testing' },
  cloud: { href: '/cybersecurity/penetration-testing/cloud', label: 'Cloud penetration testing' },
  cloudAssess: { href: '/cybersecurity/cloud-security-assessment', label: 'Cloud security assessment' },
  va: { href: '/cybersecurity/vulnerability-assessment', label: 'Vulnerability assessment' },
  redteam: { href: '/cybersecurity/red-teaming', label: 'Red teaming' },
  code: { href: '/cybersecurity/secure-code-review', label: 'Secure code review' },
  vciso: { href: '/cybersecurity/virtual-ciso', label: 'Virtual CISO' },
  ai: { href: '/ai-security', label: 'AI & LLM security testing' },
  llm: { href: '/ai-security/llm-penetration-testing', label: 'LLM penetration testing' },
  aiRed: { href: '/ai-security/ai-red-teaming', label: 'AI red teaming' },
  aiGov: { href: '/ai-security/ai-governance', label: 'AI governance consulting' },
  gap: { href: '/compliance/gap-assessment', label: 'Compliance gap assessment' },
  vendor: { href: '/compliance/vendor-risk-assessment', label: 'Vendor risk assessment' },
} as const

/** For LinkCards (name/body form). */
export const card = (s: { href: string; label: string }, body: string) => ({ href: s.href, name: s.label, body })
