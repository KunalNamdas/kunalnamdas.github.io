import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { Button } from '@/components/ui/Button'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { TerminalSearch } from '@/components/errors/TerminalSearch'
import { Icon } from '@/components/ui/Icon'

export const metadata: Metadata = { title: { absolute: 'Access denied: 404 | Kunal Namdas' }, robots: { index: false, follow: true } }

const popular = [
  { href: '/cybersecurity/vapt', label: 'VAPT services' },
  { href: '/cybersecurity/penetration-testing', label: 'Penetration testing' },
  { href: '/ai-security', label: 'AI / LLM security' },
  { href: '/cybersecurity/red-teaming', label: 'Red teaming' },
  { href: '/resources/sample-security-report', label: 'Sample VAPT report' },
  { href: '/blog', label: 'Blog' },
]

/** Custom 404 (spec 7.9): "Access Denied: 404" glitch, terminal search, popular links. */
export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="relative overflow-hidden pt-[var(--header-h)]">
      <GridBackground />
      <RedGlow className="top-1/3 left-1/2 h-[36rem] w-[56rem] -translate-x-1/2" intensity={0.28} />
      <div className="container-site relative grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs tracking-[0.3em] text-red-400 uppercase">Error 404 · route not found</p>
          <h1 id="nf-title" className="mt-5 text-5xl leading-[1.02] font-bold tracking-[-0.03em] md:text-7xl">
            <span className="sr-only">Access denied: 404</span>
            <span aria-hidden className="glitch" data-text="Access denied:">
              Access denied:
            </span>{' '}
            <span aria-hidden className="font-mono font-semibold text-red-400">
              404
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-text-1">
            Either this page moved, or someone typed a path we don’t serve. No vulnerability here, we checked. Search below or jump to a popular page.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/" arrow>
              Back to home
            </Button>
            <Button href="/contact" variant="ghost">
              Get a quote
            </Button>
          </div>
          <nav aria-label="Popular pages" className="mt-10">
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Popular pages</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {popular.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="group flex items-center justify-between rounded-xl border border-line bg-bg-1/70 px-4 py-3 text-sm text-text-1 hover:border-red-400/50 hover:text-text-0">
                    {p.label}
                    <Icon name="arrow" className="h-4 w-4 text-text-2 transition-transform group-hover:translate-x-0.5 group-hover:text-red-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="lg:col-span-6">
          <TerminalSearch />
        </div>
      </div>
    </section>
  )
}
