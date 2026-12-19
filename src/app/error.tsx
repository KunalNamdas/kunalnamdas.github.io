'use client'

import { useEffect } from 'react'
import Link from '@/components/ui/SiteLink'
import { site } from '@/config/site'
import { GridBackground } from '@/components/backgrounds/Backgrounds'
import { Button } from '@/components/ui/Button'

/** Runtime error boundary for every page under the root layout (shown as the 500 page). */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  const digest = error instanceof Error && 'digest' in error ? String((error as Error & { digest?: string }).digest ?? '') : ''

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section aria-labelledby="err-title" className="relative grid min-h-[80vh] place-items-center overflow-hidden pt-[var(--header-h)]">
      <GridBackground />
      <div className="container-site relative py-16 text-center">
        <p className="font-mono text-xs tracking-[0.3em] text-red-400 uppercase">Error 500 · unexpected fault</p>
        <h1 id="err-title" className="mt-5 text-5xl font-bold tracking-[-0.03em] md:text-7xl">
          <span className="sr-only">Something broke on our side</span>
          <span aria-hidden className="glitch" data-text="Something broke">
            Something broke
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg text-text-1">
          This one is on us, not you. Try again; if it keeps happening, email{' '}
          <a href={`mailto:${site.email.general}?subject=${encodeURIComponent(`Website error${digest ? ` ${digest}` : ''}`)}`} className="text-red-400 underline decoration-red-400/40 underline-offset-2 hover:decoration-red-400">
            {site.email.general}
          </a>
          .
        </p>
        {digest && <p className="mt-4 font-mono text-xs text-text-2">Reference: {digest}</p>}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={() => retry()} arrow>
            Try again
          </Button>
          <Button href="/" variant="ghost">
            Back to home
          </Button>
        </div>
        <p className="mt-8 text-sm text-text-2">
          Need a quote right now? <Link href="/contact" className="text-red-400 underline decoration-red-400/40 underline-offset-2 hover:decoration-red-400">Use the contact page</Link>.
        </p>
      </div>
    </section>
  )
}
