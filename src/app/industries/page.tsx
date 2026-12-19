import type { Metadata } from 'next'
import { industryPages } from '@/data/industries'
import { pageMetadata } from '@/lib/seo'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { LinkCards, PageHero, ProseSection } from '@/components/landing/blocks'
import { IndustryVisual } from '@/components/landing/visuals'

export const metadata: Metadata = pageMetadata({
  title: 'Cybersecurity by Industry | Regulated Sectors | Zenforce',
  description: 'Cybersecurity by industry for fintech, banks, brokers, insurance, SaaS, healthcare, e-commerce, edtech, manufacturing and government, and the rules that apply.',
  path: '/industries',
  ogImage: '/og/industries',
})

const faqs = [
  { question: 'Why does industry matter for security testing?', answer: 'Attackers, regulators and buyers differ by sector. A lending app is attacked through its APIs, a manufacturer through its IT/OT boundary, and each sector has its own regulator and evidence expectations. We scope tests around those differences.' },
  { question: 'Do you work with regulated entities?', answer: 'Yes. We align testing with RBI, SEBI CSCRF, IRDAI and CERT-In requirements, and explain where an audit must be done by a CERT-In empanelled organisation.' },
  { question: 'My industry is not listed. Can you still help?', answer: 'Yes. These pages cover the most heavily regulated and targeted sectors. The same approach applies to logistics, media, real estate, hospitality and others.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Industries', path: '/industries' }]}
        eyebrow="Industries"
        title="Cybersecurity by industry, shaped by how each sector is attacked"
        highlight="how each sector is attacked"
        intro="Cybersecurity by industry starts with two questions: how do attackers actually go after businesses like yours, and which regulators and buyers will ask for evidence? Each page below covers the regulations that apply, typical attack paths we test, and the services that fit."
        facts={[
          { label: 'Industries', value: String(industryPages.length) },
          { label: 'Regulators covered', value: 'RBI, SEBI, IRDAI, CERT-In' },
          { label: 'Laws', value: 'DPDP, GDPR, HIPAA' },
          { label: 'Based in', value: 'Pune, India' },
        ]}
        primary={{ href: '/tools/framework-finder', label: 'Which frameworks apply?' }}
        secondary={{ href: '/contact', label: 'Talk to us' }}
        visual={<IndustryVisual name="Your sector" steps={['Map how attackers get in', 'Test the paths that matter', 'Evidence for regulators and buyers']} impact="Fewer surprises at audit time" regs={['RBI', 'SEBI CSCRF', 'IRDAI', 'DPDP', 'CERT-In']} />}
      />
      <LinkCards
        id="list"
        eyebrow="Choose your industry"
        title="Industries we secure"
        intro="Regulations, attack paths and recommended services for each sector."
        alt
        items={industryPages.map((i) => ({ href: i.path, name: i.name, body: i.meta.description }))}
      />
      <ProseSection
        id="approach"
        eyebrow="Our approach"
        title="Why cybersecurity by industry beats a generic checklist"
        body={[
          'Generic security checklists treat every business the same. In practice, a stockbroker’s biggest risk is account takeover and order manipulation, an insurer’s is exposure of claims documents across partners, and a manufacturer’s is ransomware crossing from office IT into the plant. Testing that ignores those differences spends time in the wrong places.',
          'Regulation follows the same pattern. Banks and NBFCs work to RBI’s VA and PT cadence, brokers to SEBI’s CSCRF closure deadlines, insurers to IRDAI’s 2026 guidelines, and everyone in India to CERT-In’s Directions and the DPDP Act. We plan testing so the same work produces evidence for each.',
        ]}
      />
      <FaqSection faqs={faqs} title="Industry FAQs" />
      <FinalCta />
    </>
  )
}
