import Link from '@/components/ui/SiteLink'
import { addressLine, formatPhone, site, telLink } from '@/config/site'
import { MapEmbed } from '@/components/landing/MapEmbed'
import { PuneMapVisual } from '@/components/landing/visuals'
import { DevPlaceholder } from '@/components/ui/DevPlaceholder'
import { Icon } from '@/components/ui/Icon'

const dayNames = { Mo: 'Mon', Tu: 'Tue', We: 'Wed', Th: 'Thu', Fr: 'Fri', Sa: 'Sat', Su: 'Sun' } as const

/** Business hours in IST, from site.ts. Null until a real schedule is configured. */
export function hoursText(): string | null {
  const s = site.hours.schedule
  if (!s.length) return null
  return s.map((h) => `${h.days.length > 2 ? `${dayNames[h.days[0]!]}–${dayNames[h.days.at(-1)!]}` : h.days.map((d) => dayNames[d]).join(', ')} ${h.opens}–${h.closes}`).join(' · ') + ' IST'
}

/**
 * Pune office: NAP from site.ts plus a click-to-load map. Until a real
 * address exists, it shows the city and an illustrative map (never a guess).
 */
export function OfficeBlock() {
  const a = site.address
  const line = addressLine()
  const tel = telLink()
  const hours = hoursText()
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <div className="min-w-0 lg:col-span-5">
        <address className="not-italic">
          <p className="font-display text-2xl font-semibold text-text-0">{site.legalName ?? site.name}</p>
          <p className="mt-3 flex gap-3 text-text-1">
            <Icon name="pin" className="mt-1 h-4 w-4 shrink-0 text-red-400" />
            <span>{line ?? 'Pune, Maharashtra, India'}</span>
          </p>
          {tel && site.phone && (
            <p className="mt-3 flex gap-3">
              <Icon name="phone" className="mt-1 h-4 w-4 shrink-0 text-red-400" />
              <a href={tel} className="text-text-0 hover:text-red-400">{formatPhone(site.phone)}</a>
            </p>
          )}
          <p className="mt-3 flex gap-3">
            <Icon name="mail" className="mt-1 h-4 w-4 shrink-0 text-red-400" />
            <a href={`mailto:${site.email.general}`} className="text-text-0 hover:text-red-400">{site.email.general}</a>
          </p>
        </address>
        <dl className="mt-6 grid gap-4 border-t border-line pt-6 text-sm">
          <div>
            <dt className="font-mono text-[0.62rem] tracking-[0.18em] text-text-2 uppercase">Office hours</dt>
            <dd className="mt-1 text-text-0">{hours ?? 'Indian Standard Time (IST, GMT+5:30)'}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.62rem] tracking-[0.18em] text-text-2 uppercase">We also work in</dt>
            <dd className="mt-1 text-text-0">{site.hours.servedTimezones.join(' · ')}</dd>
          </div>
        </dl>
        {!a && <DevPlaceholder label="OFFICE_ADDRESS + PHONE + HOURS in site.ts" className="mt-6" />}
        {a?.mapUrl && (
          <a href={a.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-red-400 hover:underline">
            Get directions <Icon name="external" className="h-3.5 w-3.5" />
          </a>
        )}
        <p className="mt-6 text-sm text-text-2">
          On-site testing in Pune is arranged per engagement. See <Link href="/locations/pune" className="text-red-400 underline decoration-red-400/40 underline-offset-2 hover:decoration-red-400">security services in Pune</Link>.
        </p>
      </div>
      <div className="min-w-0 lg:col-span-7">
        {a ? (
          <MapEmbed query={a.geo ? `${a.geo.latitude},${a.geo.longitude}` : `${a.streetAddress}, ${a.addressLocality} ${a.postalCode}`} label={`${site.name}, ${a.addressLocality}`} />
        ) : (
          <PuneMapVisual />
        )}
      </div>
    </div>
  )
}
