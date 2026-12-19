import type { NextConfig } from 'next'
import createMDX from '@next/mdx'
import { securityHeaders, crossOriginAssetPaths } from './src/lib/security-headers'
import { legacyRedirects } from './src/lib/redirects'

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: false,
  experimental: {
    // Tailwind CSS is small; inlining removes the render-blocking stylesheet round trip for first-time visitors (most B2B traffic)
    inlineCss: true,
  },
  // Build-time PDFs (scripts/build-pdfs.mjs) released by the gated download route
  outputFileTracingIncludes: {
    '/api/download': ['./.generated/downloads/**/*'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 90],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      ...crossOriginAssetPaths.map((source) => ({
        source,
        headers: [{ key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' }],
      })),
    ]
  },
  async redirects() {
    return legacyRedirects
  },
}

const withMDX = createMDX({
  options: {
    // Strings, not imports: Turbopack needs serialisable plugin names (GFM adds tables to blog posts)
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: [],
  },
})

export default withMDX(nextConfig)
