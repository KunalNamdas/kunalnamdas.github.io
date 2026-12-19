import { site } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'

/**
 * Typed JSON-LD builders. Only fields backed by real data in site.ts are
 * emitted. Nothing is guessed (honesty rule 1 + Google structured-data policy).
 */

const ORG_ID = absoluteUrl('/#organization')
const SITE_ID = absoluteUrl('/#website')

const countryCodes: Record<string, string> = {
  India: 'IN',
  'United Arab Emirates': 'AE',
  'United States': 'US',
  'United Kingdom': 'GB',
  Australia: 'AU',
  Singapore: 'SG',
}

export function organizationSchema() {
  const sameAs = Object.values(site.socials).filter(Boolean)
  if (site.googleBusinessProfile) sameAs.push(site.googleBusinessProfile)
  const a = site.address

  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': a ? ['Organization', 'ProfessionalService'] : 'Organization',
    '@id': ORG_ID,
    name: site.name,
    ...(site.legalName && { legalName: site.legalName }),
    url: absoluteUrl('/'),
    logo: absoluteUrl('/brand/logo-mark.svg'),
    image: absoluteUrl('/opengraph-image'),
    description: site.description,
    slogan: site.tagline,
    email: site.email.general,
    ...(site.phone && { telephone: site.phone }),
    ...(site.foundingYear && { foundingDate: String(site.foundingYear) }),
    areaServed: site.areaServed.map((name) => ({ '@type': 'Country', name, identifier: countryCodes[name] })),
    ...(sameAs.length && { sameAs }),
  }

  if (a) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: a.streetAddress,
      addressLocality: a.addressLocality,
      addressRegion: a.addressRegion,
      postalCode: a.postalCode,
      addressCountry: a.addressCountry,
    }
    if (a.geo) org.geo = { '@type': 'GeoCoordinates', latitude: a.geo.latitude, longitude: a.geo.longitude }
    if (a.mapUrl) org.hasMap = a.mapUrl
    if (site.hours.schedule.length) {
      const dayMap = { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' }
      org.openingHoursSpecification = site.hours.schedule.map((s) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: s.days.map((d) => dayMap[d]),
        opens: s.opens,
        closes: s.closes,
      }))
    }
  }
  return org
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: absoluteUrl('/'),
    name: site.name,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
    // SearchAction is added in Phase 6 once on-site search exists (never point it at a 404).
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  }
}

export function serviceSchema({ name, serviceType, description, path, category }: { name: string; serviceType: string; description: string; path: string; category: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': absoluteUrl(`${path}#service`),
    name,
    serviceType,
    category,
    description,
    url: absoluteUrl(path),
    provider: { '@id': ORG_ID },
    areaServed: site.areaServed.map((n) => ({ '@type': 'Country', name: n, identifier: countryCodes[n] })),
    audience: { '@type': 'BusinessAudience', audienceType: 'CTOs, CISOs, founders and compliance leads' },
  }
}

/**
 * LocalBusiness for the Pune page. Returns null until a real, visitable
 * address is configured in site.ts (honesty rule 1: never invent NAP data).
 */
export function localBusinessSchema(path: string) {
  const a = site.address
  if (!a) return null
  const dayMap = { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' }
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': absoluteUrl(`${path}#localbusiness`),
    name: site.legalName ?? site.name,
    url: absoluteUrl(path),
    image: absoluteUrl('/opengraph-image'),
    parentOrganization: { '@id': ORG_ID },
    email: site.email.general,
    ...(site.phone && { telephone: site.phone }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.streetAddress,
      addressLocality: a.addressLocality,
      addressRegion: a.addressRegion,
      postalCode: a.postalCode,
      addressCountry: a.addressCountry,
    },
    ...(a.geo && { geo: { '@type': 'GeoCoordinates', latitude: a.geo.latitude, longitude: a.geo.longitude } }),
    ...(a.mapUrl && { hasMap: a.mapUrl }),
    ...(site.hours.schedule.length && {
      openingHoursSpecification: site.hours.schedule.map((s) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: s.days.map((d) => dayMap[d]), opens: s.opens, closes: s.closes })),
    }),
    areaServed: [
      { '@type': 'City', name: 'Pune' },
      { '@type': 'City', name: 'Pimpri-Chinchwad' },
      { '@type': 'Country', name: 'India', identifier: 'IN' },
    ],
    ...(site.googleBusinessProfile && { sameAs: [site.googleBusinessProfile] }),
  }
}

export { ORG_ID, SITE_ID }
