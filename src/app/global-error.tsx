'use client'

import { site } from '@/config/site'

/**
 * Last-resort error page, used when the root layout itself fails. It renders
 * its own document, so it uses inline styles instead of the global stylesheet.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#050505', color: '#f5f5f5', fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
        <title>Something went wrong | Kunal Namdas</title>
        <main style={{ maxWidth: 520, padding: 24, textAlign: 'center' }}>
          <p style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: '0.3em', color: '#ff4d4d', textTransform: 'uppercase' }}>Error 500</p>
          <h1 style={{ fontSize: 40, margin: '16px 0', lineHeight: 1.1 }}>Something broke on our side</h1>
          <p style={{ color: '#a1a1aa', lineHeight: 1.6 }}>Please try again. If it keeps happening, email {site.email.general}.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 28 }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{ background: '#e10600', color: '#fff', border: 0, borderRadius: 999, padding: '12px 22px', fontWeight: 600, cursor: 'pointer' }}
            >
              Try again
            </button>
            {/* A full page load is intended here: the root layout has failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ color: '#f5f5f5', border: '1px solid #333', borderRadius: 999, padding: '12px 22px', textDecoration: 'none' }}>
              Home
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}
