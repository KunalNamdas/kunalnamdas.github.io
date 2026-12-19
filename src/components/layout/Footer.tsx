import Link from '@/components/ui/SiteLink'
import { footerNav, legalNav } from '@/config/nav'
import { site, has, mailtoLink } from '@/config/site'
import { Logo } from '@/components/brand/Logo'
import { Icon, type IconName } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

const socialIcons: Record<keyof typeof site.socials, { icon: IconName; label: string }> = {
  linkedin: { icon: 'linkedin', label: 'LinkedIn' },
  github: { icon: 'github', label: 'GitHub' },
  youtube: { icon: 'youtube', label: 'YouTube' },
  x: { icon: 'x', label: 'X (Twitter)' },
  instagram: { icon: 'instagram', label: 'Instagram' },
}

export function Footer() {
  const socials = (Object.keys(site.socials) as (keyof typeof site.socials)[]).filter((k) => site.socials[k])
  const certs = site.certifications
  const year = new Date().getFullYear()

  return (
    <footer className="cv-auto border-line bg-bg-1 relative mt-auto border-t pb-20 lg:pb-0">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent"
      />

      {/* Certifications row: renders only with real data */}
      {has(certs) && (
        <div className="border-line border-b">
          <div className="container-site flex flex-wrap items-center gap-x-8 gap-y-4 py-6">
            <p className="text-text-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase">Certifications</p>
            {certs.map((c) => (
              <span key={c.name + (c.credentialId ?? '')} className="text-text-1 text-sm">
                {c.verifyUrl ? (
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-text-0"
                  >
                    {c.name}
                  </a>
                ) : (
                  c.name
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="container-site grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label={`${site.name} home`} className="inline-block">
            <Logo className="h-8" />
          </Link>
          <p className="text-text-1 mt-5 max-w-sm text-sm leading-relaxed">
            {site.tagline} Offensive security with a focus on AI and LLM systems: agents, RAG, MCP, and the
            APIs and cloud underneath.
          </p>

          <address className="text-text-1 mt-6 space-y-2.5 text-sm not-italic">
            <p className="text-text-0 font-medium">{site.name}</p>
            <p className="text-text-2">{site.jobTitle}</p>
            <p>
              <a href={mailtoLink()} className="hover:text-text-0 flex items-center gap-2.5">
                <Icon name="mail" className="h-4 w-4 text-red-400" /> {site.email.general}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Icon name="pin" className="h-4 w-4 text-red-400" /> {site.location.region},{' '}
              {site.location.countryName} · Remote worldwide
            </p>
          </address>

          {has(socials) && (
            <ul className="mt-6 flex gap-2" aria-label="Social profiles">
              {socials.map((k) => (
                <li key={k}>
                  <a
                    href={site.socials[k]!}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`${site.name} on ${socialIcons[k].label}`}
                    className="border-line text-text-1 hover:text-text-0 grid h-9 w-9 place-items-center rounded-full border transition-colors hover:border-red-400/60"
                  >
                    <Icon name={socialIcons[k].icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            <Button href="/contact" size="sm" arrow>
              Let&rsquo;s Talk
            </Button>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
          {footerNav.map((col) => (
            <div key={col.title}>
              <p className="text-text-0 font-mono text-[0.7rem] tracking-[0.2em] uppercase">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-text-1 text-sm transition-colors hover:text-red-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-line border-t">
        <div className="container-site text-text-2 py-5 text-xs">
          <p>
            All testing is performed only with explicit written authorization. Engagements are delivered
            remotely, with calls in {site.hours.servedTimezones.join(' · ')}.
          </p>
        </div>
      </div>

      <div className="border-line border-t">
        <div className="container-site text-text-2 flex flex-col gap-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.{' '}
            <span className="text-text-2/70 ml-2 font-mono">[ stay patched · stay paranoid ]</span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-text-0">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
