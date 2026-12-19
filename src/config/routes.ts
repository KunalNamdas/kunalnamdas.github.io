/**
 * Registry of BUILT, indexable routes. Feeds the split XML sitemaps and the
 * HTML /sitemap page. Add a route here in the same commit that builds it,
 * so the sitemap never lists a 404 and no built page is left out.
 */

export type SitemapGroup = 'pages' | 'services' | 'blog' | 'case-studies'

export type RouteEntry = {
  path: string
  group: SitemapGroup
  /** ISO date of the last meaningful content change */
  lastModified: string
  priority?: number
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly'
}

const UPDATED = '2026-12-19'

export const routes: RouteEntry[] = [
  { path: '/', group: 'pages', lastModified: UPDATED, priority: 1, changeFrequency: 'weekly' },
  // AI security: the primary specialization
  ...[
    '/ai-security',
    '/ai-security/llm-penetration-testing',
    '/ai-security/ai-red-teaming',
    '/ai-security/agentic-ai-mcp-security',
    '/ai-security/rag-security',
  ].map((path): RouteEntry => ({
    path,
    group: 'services',
    lastModified: UPDATED,
    priority: path === '/ai-security' ? 0.95 : 0.9,
    changeFrequency: 'monthly',
  })),
  // Offensive security services (content in src/data/services)
  ...[
    '/cybersecurity',
    '/cybersecurity/penetration-testing',
    '/cybersecurity/penetration-testing/web-application',
    '/cybersecurity/penetration-testing/api',
    '/cybersecurity/penetration-testing/mobile-application',
    '/cybersecurity/penetration-testing/network',
    '/cybersecurity/penetration-testing/network/internal',
    '/cybersecurity/penetration-testing/network/external',
    '/cybersecurity/penetration-testing/cloud',
    '/cybersecurity/red-teaming',
    '/cybersecurity/vapt',
    '/cybersecurity/vulnerability-assessment',
    '/cybersecurity/cloud-security-assessment',
    '/cybersecurity/secure-code-review',
  ].map((path): RouteEntry => ({
    path,
    group: 'services',
    lastModified: UPDATED,
    priority: path === '/cybersecurity' || path === '/cybersecurity/red-teaming' ? 0.85 : 0.75,
    changeFrequency: 'monthly',
  })),
  // Research: case studies (src/content/case-studies)
  ...[
    '/case-studies',
    '/case-studies/llm-chatbot-indirect-prompt-injection',
    '/case-studies/fintech-lending-api-bola',
    '/case-studies/aws-ci-token-to-admin',
    '/case-studies/healthcare-saas-s3-phi-exposure',
    '/case-studies/manufacturing-network-domain-admin',
    '/case-studies/ecommerce-checkout-price-manipulation',
  ].map((path): RouteEntry => ({
    path,
    group: 'case-studies',
    lastModified: UPDATED,
    priority: path === '/case-studies' ? 0.8 : 0.6,
    changeFrequency: 'monthly',
  })),
  // Resources, glossary
  ...[
    '/resources',
    '/resources/sample-security-report',
    ...['ai-llm', 'web-application', 'api', 'network', 'cloud', 'red-team', 'mobile'].map((slug) => `/resources/sample-security-report/${slug}`),
    '/resources/security-checklists',
    '/resources/field-notes',
    '/resources/field-notes/bybit-hack-safe-wallet-supply-chain',
    '/resources/field-notes/snowflake-customer-breaches-infostealer-credentials',
    '/glossary',
  ].map((path): RouteEntry => ({
    path,
    group: 'pages',
    lastModified: path.startsWith('/resources/sample-security-report') ? '2026-12-20' : UPDATED,
    priority: path.startsWith('/resources/sample-security-report') ? 0.7 : 0.6,
    changeFrequency: 'monthly',
  })),
  // Blog (src/content/blog). Tag archives are noindex and stay out of the sitemap.
  ...[
    '/blog',
    '/blog/category/red-teaming',
    '/blog/category/vapt-pentesting',
    '/blog/category/ai-security',
    '/blog/category/cloud-security',
    '/blog/authors/kunal-namdas',
    '/blog/owasp-top-10-for-llm-applications',
    '/blog/how-to-pentest-an-ai-chatbot',
    '/blog/api-penetration-testing-checklist',
    '/blog/internal-vs-external-network-penetration-testing',
    '/blog/cloud-penetration-testing-aws',
    '/blog/what-is-vapt',
    '/blog/prompt-injection-examples',
    '/blog/mcp-security-risks',
    '/blog/rag-security-best-practices',
    '/blog/active-directory-attack-paths',
    '/blog/bola-vs-idor',
  ].map((path): RouteEntry => ({
    path,
    group: 'blog',
    lastModified: UPDATED,
    priority:
      path === '/blog'
        ? 0.8
        : path.startsWith('/blog/category') || path.startsWith('/blog/authors')
          ? 0.5
          : 0.7,
    changeFrequency: path === '/blog' ? 'weekly' : 'monthly',
  })),
  // About, contact
  ...['/about', '/experience', '/projects', '/research', '/methodology', '/contact'].map(
    (path): RouteEntry => ({
      path,
      group: 'pages',
      lastModified: UPDATED,
      priority: path === '/about' ? 0.9 : path === '/research' ? 0.85 : 0.7,
      changeFrequency: 'monthly',
    }),
  ),
  ...['/privacy', '/disclaimer', '/responsible-disclosure', '/sitemap'].map((path): RouteEntry => ({
    path,
    group: 'pages',
    lastModified: UPDATED,
    priority: 0.3,
    changeFrequency: 'yearly',
  })),
]

export const sitemapGroups: SitemapGroup[] = ['pages', 'services', 'blog', 'case-studies']

const built = new Set(routes.map((r) => r.path))

/**
 * True when an internal path (ignoring #hash / ?query) is a built page.
 * Links to not-yet-built pages render normally but skip prefetching.
 */
export function isBuilt(href: string): boolean {
  const path = href.split(/[?#]/)[0] || '/'
  return built.has(path)
}

/** Never indexed, never in sitemaps */
export const noindexPaths: string[] = []
