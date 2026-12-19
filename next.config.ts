import type { NextConfig } from 'next'
import createMDX from '@next/mdx'

/**
 * Static export for GitHub Pages (kunalnamdas.github.io).
 * `next build` writes the whole site to ./out. Static export has no server, so
 * there are no headers(), redirects(), API routes or on-demand image
 * optimisation (see node_modules/next/dist/docs/app/guides/static-exports.md).
 * GitHub Pages serves /about from out/about.html, so trailingSlash stays false.
 */
const nextConfig: NextConfig = {
  output: 'export',
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: false,
  experimental: {
    // Tailwind CSS is small; inlining removes the render-blocking stylesheet round trip
    inlineCss: true,
  },
  images: {
    // No image server on GitHub Pages: images ship as-is (pre-optimise them in /public)
    unoptimized: true,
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
