import type { Metadata } from 'next'
import { locations } from '@/data/locations'
import { pageMetadata } from '@/lib/seo'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { LinkCards, PageHero, ProseSection } from '@/components/landing/blocks'
import { PuneMapVisual } from '@/components/landing/visuals'

export const metadata: Metadata = pageMetadata({
  title: 'Locations | Pune Head Office, India & Worldwide | Zenforce',
  description: 'Zenforce locations: our head office and testing team are in Pune, serving clients across India, the UAE, USA, UK, Australia and Singapore, mostly remotely.',
  path: '/locations',
  ogImage: '/og/locations',
})

const pick = (kinds: string[]) => locations.filter((l) => kinds.includes(l.kind)).map((l) => ({ href: l.path, name: l.kind === 'service-city' ? l.keyword.charAt(0).toUpperCase() + l.keyword.slice(1) : l.place, body: l.meta.description }))

const faqs = [
  { question: 'Where is Zenforce based?', answer: 'Our head office and testing team are in Pune, Maharashtra. We do not have offices in other cities or countries.' },
  { question: 'Do you work on-site outside Pune?', answer: 'Yes, on request. Travel is agreed in the quote. Most application, API and cloud testing is remote.' },
  { question: 'Which countries do you serve?', answer: 'Mostly India, the UAE, USA, UK, Australia and Singapore, and other countries on request.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Locations', path: '/locations' }]}
        eyebrow="Locations"
        title="Based in Pune. Testing for clients across India and abroad."
        highlight="across India and abroad"
        intro="Our only office is in Pune, where our testers and consultants work. From here we serve clients across India and in the UAE, USA, UK, Australia and Singapore, remotely for most work and on-site when a test or workshop needs us in the room."
        facts={[
          { label: 'Head office', value: 'Pune' },
          { label: 'Indian cities', value: '7 covered' },
          { label: 'Countries', value: '5 + India' },
          { label: 'On-site', value: 'On request' },
        ]}
        primary={{ href: '/locations/pune', label: 'Zenforce in Pune' }}
        secondary={{ href: '/contact', label: 'Talk to us' }}
        visual={<PuneMapVisual />}
      />
      <LinkCards id="pune" eyebrow="Head office" title="Pune" intro="Our base, with dedicated pages for the services Pune companies ask for most." alt items={[...pick(['pune']), ...pick(['service-city']).filter((x) => x.href.startsWith('/locations/pune/'))]} />
      <LinkCards id="india" eyebrow="India" title="Indian cities we serve" intro="Remote delivery from Pune, with on-site work on request." items={[...pick(['india-hub']), ...pick(['india-city'])]} />
      <LinkCards id="international" eyebrow="International" title="Countries we serve" intro="Remote delivery from India, mapped to local regulations and time zones." alt items={[...pick(['country']), ...pick(['service-city']).filter((x) => !x.href.startsWith('/locations/pune/'))]} />
      <ProseSection
        id="model"
        eyebrow="Delivery model"
        title="One team, remote by default"
        body={[
          'We keep one team in one place so that every engagement gets the same methodology, reporting and quality. Application, API, cloud and external network testing is done remotely over agreed source IP addresses. Internal network, Wi-Fi and OT work, and workshops, can be done on-site.',
          'Each location page explains the regulations, industries, time-zone overlap and pricing currency that apply there, rather than repeating the same text with a different city name.',
        ]}
      />
      <FaqSection faqs={faqs} title="Location FAQs" />
      <FinalCta />
    </>
  )
}
