import { site, socialUrls, has } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'

/**
 * Typed JSON-LD builders for a personal brand site. Only fields backed by real
 * data in site.ts are emitted. Nothing is guessed (Google structured-data policy).
 */

export const PERSON_ID = absoluteUrl('/#person')
export const SITE_ID = absoluteUrl('/#website')
/** Kept for older imports: the publisher/author of everything on this site is the person. */
export const ORG_ID = PERSON_ID

export function personSchema() {
  const sameAs = socialUrls()
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.name,
    url: absoluteUrl('/'),
    image: absoluteUrl('/og/home.png'),
    jobTitle: site.jobTitle,
    description: site.description,
    email: `mailto:${site.email.general}`,
    knowsAbout: site.knowsAbout,
    address: {
      '@type': 'PostalAddress',
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    nationality: { '@type': 'Country', name: site.location.countryName },
    ...(has(site.education) && {
      alumniOf: site.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
    }),
    ...(has(site.certifications) && {
      hasCredential: site.certifications.map((c) => ({
        '@type': 'EducationalOccupationalCredential',
        name: c.name,
        credentialCategory: 'certification',
        recognizedBy: { '@type': 'Organization', name: c.issuer },
        ...(c.verifyUrl && { url: c.verifyUrl }),
      })),
    }),
    ...(site.achievements.some((a) => a.kind === 'recognition') && {
      award: site.achievements.filter((a) => a.kind === 'recognition').map((a) => `${a.title} (${a.issuer}, ${a.date ?? ''})`.replace(', )', ')')),
    }),
    ...(sameAs.length && { sameAs }),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: absoluteUrl('/'),
    name: site.name,
    alternateName: `${site.name}: AI & LLM Security`,
    description: site.description,
    publisher: { '@id': PERSON_ID },
    author: { '@id': PERSON_ID },
    inLanguage: 'en',
  }
}

/** Home page: ProfilePage whose main entity is the person (Google profile-page rich result). */
export function profilePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': absoluteUrl('/about#profile'),
    url: absoluteUrl('/about'),
    name: `${site.name}: ${site.jobTitle}`,
    isPartOf: { '@id': SITE_ID },
    mainEntity: { '@id': PERSON_ID },
    dateModified: site.legal.lastUpdated,
  }
}

export type Crumb = { name: string; path: string }

/** ItemList of public repositories for /projects. */
export function projectsSchema(
  items: { name: string; repo: string; summary: string; language: string; created: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${site.name}: open-source security projects`,
    itemListElement: items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'SoftwareSourceCode',
        name: p.name,
        description: p.summary,
        codeRepository: p.repo,
        url: p.repo,
        programmingLanguage: p.language === 'Markdown' ? undefined : p.language,
        dateCreated: p.created,
        author: { '@id': PERSON_ID },
      },
    })),
  }
}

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

export function serviceSchema({
  name,
  serviceType,
  description,
  path,
  category,
}: {
  name: string
  serviceType: string
  description: string
  path: string
  category: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': absoluteUrl(`${path}#service`),
    name,
    serviceType,
    category,
    description,
    url: absoluteUrl(path),
    provider: { '@id': PERSON_ID },
    areaServed: 'Worldwide',
    audience: { '@type': 'BusinessAudience', audienceType: 'CTOs, CISOs, founders and AI product teams' },
  }
}
