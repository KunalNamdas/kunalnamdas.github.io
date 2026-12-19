import Link from '@/components/ui/SiteLink'
import { CookieSettingsItem } from '@/components/analytics/CookieConsent'
import { footerNav, legalNav } from '@/config/nav'
import { site, has, telLink, whatsappLink, formatPhone } from '@/config/site'
import { Logo } from '@/components/brand/Logo'
import { Icon, type IconName } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

const socialIcons: Record<keyof typeof site.socials, { icon: IconName; label: string }> = {
  linkedin: { icon: 'linkedin', label: 'LinkedIn' },
  x: { icon: 'x', label: 'X (Twitter)' },
  instagram: { icon: 'instagram', label: 'Instagram' },
  youtube: { icon: 'youtube', label: 'YouTube' },
  github: { icon: 'github', label: 'GitHub' },
}

export function Footer() {
  const tel = telLink()
  const wa = whatsappLink('Hi Zenforce, I found you through your website.')
  const socials = (Object.keys(site.socials) as (keyof typeof site.socials)[]).filter((k) => site.socials[k])
  const certs = [...site.certifications.company, ...site.certifications.team]
  const a = site.address
  const year = new Date().getFullYear()

  return (
    <footer className="cv-auto relative mt-auto border-t border-line bg-bg-1 pb-20 lg:pb-0">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent" />

      {/* Certifications row: renders only with real data */}
      {has(certs) && (
        <div className="border-b border-line">
          <div className="container-site flex flex-wrap items-center gap-x-8 gap-y-4 py-6">
            <p className="font-mono text-[0.7rem] tracking-[0.2em] text-text-2 uppercase">Certifications</p>
            {certs.map((c) => (
              <span key={c.name + (c.credentialId ?? '')} className="text-sm text-text-1">
                {c.verifyUrl ? (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-text-0">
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
          <Link href="/" aria-label="Zenforce home" className="inline-block">
            <Logo className="h-8" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-text-1">
            {site.tagline} Manual-first VAPT, AI/LLM security and audit readiness, from Pune for teams in India and worldwide.
          </p>

          {/* NAP: identical everywhere (reads from site.ts) */}
          <address className="mt-6 space-y-2.5 text-sm text-text-1 not-italic">
            <p className="font-medium text-text-0">{site.legalName ?? site.name}</p>
            {a && (
              <p className="flex gap-2.5">
                <Icon name="pin" className="mt-0.5 h-4 w-4 text-red-400" />
                <span>
                  {a.streetAddress}, {a.addressLocality}, {a.addressRegion} {a.postalCode}, India
                </span>
              </p>
            )}
            {tel && site.phone && (
              <p>
                <a href={tel} className="flex items-center gap-2.5 hover:text-text-0">
                  <Icon name="phone" className="h-4 w-4 text-red-400" /> {formatPhone(site.phone)}
                </a>
              </p>
            )}
            <p>
              <a href={`mailto:${site.email.general}`} className="flex items-center gap-2.5 hover:text-text-0">
                <Icon name="mail" className="h-4 w-4 text-red-400" /> {site.email.general}
              </a>
            </p>
            {wa && (
              <p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-text-0">
                  <Icon name="whatsapp" className="h-4 w-4 text-red-400" /> Chat on WhatsApp
                </a>
              </p>
            )}
          </address>

          {has(socials) && (
            <ul className="mt-6 flex gap-2" aria-label="Social media">
              {socials.map((k) => (
                <li key={k}>
                  <a
                    href={site.socials[k]!}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`Zenforce on ${socialIcons[k].label}`}
                    className="grid h-9 w-9 place-items-center rounded-full border border-line text-text-1 transition-colors hover:border-red-400/60 hover:text-text-0"
                  >
                    <Icon name={socialIcons[k].icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            <Button href="/contact" size="sm" arrow>
              Get a Quote
            </Button>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4 xl:grid-cols-7 xl:gap-6">
          {footerNav.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[0.7rem] tracking-[0.2em] text-text-0 uppercase">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-text-1 transition-colors hover:text-red-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-site py-5 text-xs text-text-2">
          <p>
            Serving clients across {site.areaServed.slice(0, -1).join(', ')} and {site.areaServed.at(-1)}, remotely and
            on-site on request. Delivery hours cover {site.hours.servedTimezones.join(' · ')}.
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-4 py-6 text-xs text-text-2 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName ?? site.name}. All rights reserved.
            {site.gstin && <span className="ml-3">GSTIN {site.gstin}</span>}
            {site.cin && <span className="ml-3">CIN {site.cin}</span>}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-text-0">
                  {l.label}
                </Link>
              </li>
            ))}
            <CookieSettingsItem className="hover:text-text-0" />
          </ul>
        </div>
      </div>
    </footer>
  )
}
