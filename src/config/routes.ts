/**
 * Registry of BUILT, indexable routes. Feeds the split XML sitemaps and the
 * HTML /sitemap page. Add a route here in the same commit that builds it,
 * so the sitemap never lists a 404 and no built page is left out.
 */

export type SitemapGroup = 'pages' | 'services' | 'compliance' | 'locations' | 'blog' | 'case-studies'

export type RouteEntry = {
  path: string
  group: SitemapGroup
  /** ISO date of the last meaningful content change */
  lastModified: string
  priority?: number
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly'
}

export const routes: RouteEntry[] = [
  { path: '/', group: 'pages', lastModified: '2026-12-09', priority: 1, changeFrequency: 'weekly' },
  // Phase 3: service + AI security pages (content in src/data/services)
  { path: '/cybersecurity', group: 'services', lastModified: '2026-12-09', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/cybersecurity/vapt', group: 'services', lastModified: '2026-12-09', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/cybersecurity/penetration-testing', group: 'services', lastModified: '2026-12-09', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/cybersecurity/penetration-testing/web-application', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/penetration-testing/api', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/penetration-testing/mobile-application', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/penetration-testing/network', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/penetration-testing/network/internal', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/penetration-testing/network/external', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/penetration-testing/cloud', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/vulnerability-assessment', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/cloud-security-assessment', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/red-teaming', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/secure-code-review', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/cybersecurity/virtual-ciso', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-security', group: 'services', lastModified: '2026-12-09', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/ai-security/llm-penetration-testing', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-security/ai-red-teaming', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-security/agentic-ai-mcp-security', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-security/rag-security', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-security/ai-governance', group: 'services', lastModified: '2026-12-09', priority: 0.8, changeFrequency: 'monthly' },
  // Phase 4: compliance (src/data/compliance), industries (src/data/industries), locations (src/data/locations).
  // Listed statically so this client-imported module never pulls page content into the browser bundle.
  ...[
    '/compliance',
    '/compliance/iso-27001',
    '/compliance/soc-1',
    '/compliance/soc-2',
    '/compliance/hipaa',
    '/compliance/pci-dss',
    '/compliance/dpdp-act',
    '/compliance/gdpr',
    '/compliance/cert-in',
    '/compliance/sebi-cscrf',
    '/compliance/rbi',
    '/compliance/irdai',
    '/compliance/iso-42001',
    '/compliance/nist-csf',
    '/compliance/gap-assessment',
    '/compliance/vendor-risk-assessment',
  ].map((path): RouteEntry => ({ path, group: 'compliance', lastModified: '2026-12-09', priority: path === '/compliance' ? 0.9 : 0.8, changeFrequency: 'monthly' })),
  ...[
    '/industries',
    '/industries/fintech',
    '/industries/banking-nbfc',
    '/industries/saas',
    '/industries/healthcare',
    '/industries/stockbrokers-amcs',
    '/industries/e-commerce',
    '/industries/insurance',
    '/industries/edtech',
    '/industries/manufacturing-ot',
    '/industries/government-psu',
    '/tools/framework-finder',
  ].map((path): RouteEntry => ({ path, group: 'pages', lastModified: '2026-12-09', priority: 0.7, changeFrequency: 'monthly' })),
  ...[
    '/locations',
    '/in',
    '/locations/pune',
    '/locations/pune/vapt',
    '/locations/pune/penetration-testing',
    '/locations/pune/iso-27001-consultant',
    '/locations/mumbai',
    '/locations/bengaluru',
    '/locations/delhi-ncr',
    '/locations/hyderabad',
    '/locations/chennai',
    '/locations/ahmedabad',
    '/locations/uae',
    '/locations/uae/vapt',
    '/locations/usa',
    '/locations/usa/penetration-testing',
    '/locations/uk',
    '/locations/australia',
    '/locations/singapore',
  ].map((path): RouteEntry => ({ path, group: 'locations', lastModified: '2026-12-09', priority: path === '/locations/pune' ? 0.9 : 0.7, changeFrequency: 'monthly' })),
  // By-challenge solution pages (src/data/solutions)
  ...[
    '/solutions',
    '/solutions/pre-launch-security',
    '/solutions/customer-security-review',
    '/solutions/compliance-readiness',
    '/solutions/cloud-security',
    '/solutions/security-leadership',
    '/solutions/payment-security',
  ].map((path): RouteEntry => ({ path, group: 'services', lastModified: '2026-12-10', priority: path === '/solutions' ? 0.8 : 0.7, changeFrequency: 'monthly' })),
  // Phase 5: case studies (src/content/case-studies), resources, glossary and tools
  ...[
    '/case-studies',
    '/case-studies/fintech-lending-api-bola',
    '/case-studies/healthcare-saas-s3-phi-exposure',
    '/case-studies/saas-soc2-type1-90-days',
    '/case-studies/llm-chatbot-indirect-prompt-injection',
    '/case-studies/aws-ci-token-to-admin',
    '/case-studies/pune-manufacturing-network-domain-admin',
    '/case-studies/ecommerce-checkout-price-manipulation',
    '/case-studies/edtech-dpdp-readiness',
  ].map((path): RouteEntry => ({ path, group: 'case-studies', lastModified: '2026-12-09', priority: path === '/case-studies' ? 0.8 : 0.6, changeFrequency: 'monthly' })),
  ...[
    '/resources',
    '/resources/sample-security-report',
    '/resources/security-checklists',
    '/resources/field-notes',
    '/resources/field-notes/bybit-hack-safe-wallet-supply-chain',
    '/resources/field-notes/snowflake-customer-breaches-infostealer-credentials',
    '/glossary',
    '/tools/vapt-cost-estimator',
  ].map((path): RouteEntry => ({ path, group: 'pages', lastModified: '2026-12-09', priority: path === '/resources/sample-security-report' || path === '/tools/vapt-cost-estimator' ? 0.8 : 0.6, changeFrequency: 'monthly' })),
  // Phase 6: blog (src/content/blog). Tag archives are noindex and stay out of the sitemap.
  ...[
    '/blog',
    '/blog/category/vapt-pentesting',
    '/blog/category/ai-security',
    '/blog/category/compliance',
    '/blog/category/cloud-security',
    '/blog/category/buyer-guides',
    '/blog/authors/zenforce-team',
    '/blog/vapt-cost-in-india',
    '/blog/what-is-vapt',
    '/blog/how-to-choose-a-vapt-company-in-pune',
    '/blog/owasp-top-10-for-llm-applications',
    '/blog/how-to-pentest-an-ai-chatbot',
    '/blog/api-penetration-testing-checklist',
    '/blog/iso-27001-certification-process-india',
    '/blog/soc-1-vs-soc-2-vs-iso-27001',
    '/blog/dpdp-act-compliance-checklist',
    '/blog/pci-dss-v4-requirements-india',
    '/blog/internal-vs-external-network-penetration-testing',
    '/blog/cloud-penetration-testing-aws',
  ].map((path): RouteEntry => ({ path, group: 'blog', lastModified: '2026-12-10', priority: path === '/blog' ? 0.8 : path.startsWith('/blog/category') || path.startsWith('/blog/authors') ? 0.5 : 0.7, changeFrequency: path === '/blog' ? 'weekly' : 'monthly' })),
  // Phase 7: company, conversion and legal pages. /thank-you is noindex and stays out.
  ...['/contact', '/pricing', '/company/about', '/company/methodology', '/company/trust', '/careers', '/partners'].map(
    (path): RouteEntry => ({ path, group: 'pages', lastModified: '2026-12-10', priority: path === '/contact' || path === '/pricing' ? 0.8 : 0.6, changeFrequency: 'monthly' }),
  ),
  ...['/privacy', '/terms', '/cookies', '/disclaimer', '/responsible-disclosure', '/sitemap'].map((path): RouteEntry => ({ path, group: 'pages', lastModified: '2026-12-10', priority: 0.3, changeFrequency: 'yearly' })),
]

export const sitemapGroups: SitemapGroup[] = ['pages', 'services', 'compliance', 'locations', 'blog', 'case-studies']

const built = new Set(routes.map((r) => r.path))

/**
 * True when an internal path (ignoring #hash / ?query) is a built page.
 * Links to not-yet-built pages render normally but skip prefetching, so the
 * phased build never produces prefetch 404s in the console.
 */
export function isBuilt(href: string): boolean {
  const path = href.split(/[?#]/)[0] || '/'
  return built.has(path)
}

/** Never indexed, never in sitemaps */
export const noindexPaths = ['/styleguide', '/thank-you', '/api']
