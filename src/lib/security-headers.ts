/**
 * Security headers for every response.
 *
 * CSP strategy: STATIC policy (set at build time) so every marketing page can
 * stay statically generated and CDN-cached. A per-request nonce would force
 * every page into dynamic rendering (see Next.js CSP guide), which costs LCP.
 *
 * Trade-off (honest): Next.js App Router injects inline <script> tags for the
 * RSC payload, so `script-src` needs 'unsafe-inline' in static mode. Everything
 * else is locked down (no eval in production, no plugins, no framing, no
 * third-party hosts beyond the explicit allowlist below). Revisit in Phase 8.
 */

const isDev = process.env.NODE_ENV === 'development'

/** Third-party hosts we explicitly allow. Keep this list short. */
const allow = {
  // Google Tag Manager + GA4: loaded only after cookie consent (Google's documented CSP hosts)
  gtm: ['https://*.googletagmanager.com'],
  gaConnect: ['https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://*.googletagmanager.com'],
  // Cal.com / Calendly booking embeds (Phase 7)
  booking: ['https://cal.com', 'https://app.cal.com', 'https://calendly.com'],
  // Google Maps click-to-load embed (Pune page / contact)
  maps: ['https://www.google.com', 'https://maps.google.com'],
  // Cloudflare Turnstile (optional)
  turnstile: ['https://challenges.cloudflare.com'],
}

const csp = [
  `default-src 'self'`,
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval' " : ''}${[...allow.gtm, ...allow.booking, ...allow.turnstile].join(' ')}`,
  `style-src 'self' 'unsafe-inline'`,
  `img-src 'self' data: blob: https://*.googletagmanager.com https://*.google-analytics.com https://maps.gstatic.com https://*.googleapis.com`,
  `font-src 'self'`,
  `connect-src 'self' ${isDev ? 'ws: ' : ''}${[...allow.gaConnect, ...allow.booking].join(' ')}`,
  `frame-src ${[...allow.booking, ...allow.maps, ...allow.turnstile].join(' ')}`,
  `worker-src 'self' blob:`,
  `media-src 'self'`,
  `manifest-src 'self'`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ')

export const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value:
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=()',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  { key: 'Origin-Agent-Cluster', value: '?1' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
]

/** Assets that other origins legitimately load (social previews, brand kit). */
export const crossOriginAssetPaths = [
  '/brand/:path*',
  '/og/:path*',
  '/icons/:path*',
  '/:path*/opengraph-image',
  '/:path*/opengraph-image/:id',
  '/:path*/twitter-image',
  '/:path*/twitter-image/:id',
  '/favicon.ico',
  '/apple-icon.png',
  '/icon.svg',
]
