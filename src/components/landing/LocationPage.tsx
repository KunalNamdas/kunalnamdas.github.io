import type { LocationContent } from '@/data/landing-types'
import { site, has, formatPhone } from '@/config/site'
import { JsonLd } from '@/components/seo/JsonLd'
import { localBusinessSchema, serviceSchema } from '@/lib/schema'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import { Band, CardGrid, H2, LinkCards, PageHero, ProseSection, RegulationList, RelatedRail } from './blocks'
import { PuneMapVisual, TimezoneVisual } from './visuals'
import { MapEmbed } from './MapEmbed'

/**
 * Location page template, spec 7.6. Every page is built from its own unique
 * sections (anti-doorway rule). Only Pune claims a physical office, and even
 * there the address/phone/map render only once real NAP data is in site.ts.
 */

function OfficeBlock() {
  const a = site.address
  const days = { Mo: 'Mon', Tu: 'Tue', We: 'Wed', Th: 'Thu', Fr: 'Fri', Sa: 'Sat', Su: 'Sun' }
  return (
    <Band id="visit" alt>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <H2 id="visit" eyebrow="Visit or call" description="Our head office and testing team are in Pune. Meetings at our office or yours, by appointment.">
            Zenforce in Pune
          </H2>
          <address className="mt-8 space-y-4 not-italic">
            <p className="font-display text-xl font-semibold text-text-0">{site.legalName ?? site.name}</p>
            {a && (
              <p className="flex gap-3 text-text-1">
                <Icon name="pin" className="mt-1 h-4 w-4 shrink-0 text-red-400" />
                <span>
                  {a.streetAddress}, {a.addressLocality}, {a.addressRegion} {a.postalCode}, India
                </span>
              </p>
            )}
            {site.phone && (
              <p className="flex gap-3">
                <Icon name="phone" className="mt-1 h-4 w-4 shrink-0 text-red-400" />
                <a href={`tel:${site.phone}`} className="text-text-0 hover:text-red-400">
                  {formatPhone(site.phone)}
                </a>
              </p>
            )}
            <p className="flex gap-3">
              <Icon name="mail" className="mt-1 h-4 w-4 shrink-0 text-red-400" />
              <a href={`mailto:${site.email.general}`} className="text-text-0 hover:text-red-400">
                {site.email.general}
              </a>
            </p>
            {has(site.hours.schedule) && (
              <ul className="space-y-1 pl-7 text-sm text-text-2">
                {site.hours.schedule.map((s) => (
                  <li key={s.days.join()}>
                    {s.days.map((d) => days[d]).join(', ')} · {s.opens}–{s.closes} IST
                  </li>
                ))}
              </ul>
            )}
          </address>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact?service=Not%20sure%20yet&city=Pune" arrow>
              Book a meeting in Pune
            </Button>
            {a?.mapUrl && (
              <Button href={a.mapUrl} variant="ghost">
                Get directions
              </Button>
            )}
            {site.googleBusinessProfile && (
              <Button href={site.googleBusinessProfile} variant="ghost">
                Google Business Profile
              </Button>
            )}
          </div>
        </div>
        <div className="min-w-0 lg:col-span-7">
          {a ? (
            <MapEmbed query={a.geo ? `${a.geo.latitude},${a.geo.longitude}` : `${a.streetAddress}, ${a.addressLocality} ${a.postalCode}`} label={`${site.name}, ${a.addressLocality}`} />
          ) : (
            <PuneMapVisual />
          )}
        </div>
      </div>
    </Band>
  )
}

export function LocationPage({ l }: { l: LocationContent }) {
  const contact = `/contact?service=${encodeURIComponent(l.contactService)}&city=${encodeURIComponent(l.place)}`
  const regNames = l.regulations?.items.map((r) => r.name) ?? []
  const visual =
    l.kind === 'pune' ? (
      <PuneMapVisual />
    ) : l.zone ? (
      <TimezoneVisual place={l.place} zone={l.zone.label} offset={l.zone.offsetMinutes} regs={regNames} />
    ) : (
      <TimezoneVisual place={l.place} zone="IST" offset={330} regs={regNames} />
    )
  const lb = l.kind === 'pune' ? localBusinessSchema(l.path) : null
  return (
    <>
      <JsonLd data={serviceSchema({ name: l.hero.title, serviceType: 'Penetration testing and compliance readiness', description: l.meta.description, path: l.path, category: 'Location' })} />
      {lb && <JsonLd data={lb} />}
      <PageHero
        crumbs={l.crumbs}
        eyebrow={l.hero.eyebrow}
        title={l.hero.title}
        highlight={l.hero.highlight}
        intro={l.hero.intro}
        facts={l.hero.facts}
        primary={{ href: contact, label: `Get a quote${l.kind === 'country' ? ` for ${l.place}` : ''}` }}
        secondary={{ href: '/resources/sample-security-report', label: 'View sample report' }}
        visual={visual}
      />
      {l.sections.map((s, idx) => (
        <ProseSection key={s.id} id={s.id} eyebrow={s.eyebrow} title={s.title} body={s.body} glance={s.glance} alt={idx % 2 === 1} />
      ))}
      {l.kind === 'pune' && <OfficeBlock />}
      {l.areas && <CardGrid id="areas" eyebrow="Areas served" title={l.areas.title} intro={l.areas.intro} items={l.areas.items} numbered={false} />}
      {l.regulations && <RegulationList id="regulations" eyebrow="Local regulations" title={l.regulations.title} intro={l.regulations.intro} items={l.regulations.items} alt />}
      {l.industries && <CardGrid id="industries" eyebrow="Local industries" title={l.industries.title} intro={l.industries.intro} items={l.industries.items} numbered={false} />}
      {l.process && <CardGrid id="process" eyebrow="How it works" title={l.process.title} intro={l.process.intro} items={l.process.items} alt />}
      <LinkCards id="services" eyebrow="Services" title={l.services.title} intro={l.services.intro} items={l.services.items} />
      <RelatedRail caseStudy={l.caseStudy} groups={l.related} references={l.references} />
      <FaqSection faqs={l.faqs} title={`${l.place} FAQs`} />
      <FinalCta title={l.cta.title} highlight={l.cta.highlight} suffix={l.cta.suffix ?? ''} description={l.cta.description} />
    </>
  )
}
