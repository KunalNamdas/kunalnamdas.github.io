import type { NextConfig } from 'next'

type Redirect = Awaited<ReturnType<NonNullable<NextConfig['redirects']>>>[number]

/**
 * 301 map for URLs on the current gozenforce.com that change in the rebuild.
 *
 * Every path listed in the spec (section 2) is PRESERVED as-is, so this list
 * starts empty. Phase 8 fills it from a Google Search Console "Pages" export
 * (any indexed URL not in src/config/routes.ts must get an entry here).
 */
export const legacyRedirects: Redirect[] = [
  // { source: '/old-path', destination: '/new-path', permanent: true },
]
