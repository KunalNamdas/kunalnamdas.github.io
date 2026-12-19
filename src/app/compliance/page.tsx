import type { Metadata } from 'next'
import { compliance } from '@/data/compliance'
import type { ComplianceContent } from '@/data/landing-types'
import { pageMetadata } from '@/lib/seo'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { Band, H2, IssuerNote, LinkCards, PageHero, ProseSection } from '@/components/landing/blocks'
import { ComplianceVisual } from '@/components/landing/visuals'
import { FrameworkFinder } from '@/components/tools/FrameworkFinder'

export const metadata: Metadata = pageMetadata({
  title: 'Cybersecurity Compliance Services in India | Zenforce',
  description: 'Cybersecurity compliance services in India: ISO 27001, SOC 2, DPDP, CERT-In, SEBI, RBI, IRDAI, PCI DSS and more, with readiness, VAPT evidence and audit help.',
  path: '/compliance',
  ogImage: '/og/compliance',
})

const groups: { id: string; eyebrow: string; title: string; intro: string; match: ComplianceContent['category'][] }[] = [
  { id: 'indian', eyebrow: 'Indian regulation', title: 'Regulators and laws in India', intro: 'Obligations that apply by sector or because you process data in India.', match: ['Indian regulation'] },
  { id: 'standards', eyebrow: 'Standards and reports', title: 'Certifications and assurance reports customers ask for', intro: 'Certificates come from accredited bodies; SOC reports from licensed CPA firms. We get you ready.', match: ['International standard', 'Assurance report'] },
  { id: 'privacy', eyebrow: 'Privacy laws abroad', title: 'Privacy and health-data laws for export markets', intro: 'For Indian teams serving the US, EU and UK.', match: ['Privacy law'] },
  { id: 'advisory', eyebrow: 'Advisory', title: 'Where to start when several apply', intro: 'One review across every framework, and control over your suppliers.', match: ['Advisory service'] },
]

const faqs = [
  { question: 'Which compliance framework do we need first?', answer: 'Start with what is legally required for your sector and data (for example CERT-In Directions, the DPDP Act, and RBI, SEBI or IRDAI rules), then add what customers ask for, such as ISO 27001 or SOC 2. The Framework Finder above gives a first shortlist.' },
  { question: 'Do you issue ISO 27001 certificates or SOC 2 reports?', answer: 'No. ISO certificates are issued by accredited certification bodies and SOC reports by licensed CPA firms. We provide readiness, implementation support, VAPT evidence and audit support, and we stay with you through the audit.' },
  { question: 'Is a penetration test enough for compliance?', answer: 'Rarely. Most frameworks also need governance, policies, access reviews, logging, incident response and vendor management. A pentest provides key evidence for the technical controls.' },
  { question: 'Can one programme cover several frameworks?', answer: 'Yes. ISO 27001, SOC 2, DPDP and sector rules share many controls. We map them together so you build each control once and reuse the evidence.' },
  { question: 'How long does compliance readiness take?', answer: 'Typically 8 to 20 weeks depending on the framework, your starting point and scope. Each framework page shows a typical readiness timeline.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Compliance', path: '/compliance' }]}
        eyebrow="Compliance · Readiness, evidence and audit support"
        title="Cybersecurity compliance services that end in audit-ready evidence"
        highlight="audit-ready evidence"
        intro="Our cybersecurity compliance services cover Indian regulators, global standards and the privacy laws of your export markets. We find out what applies, close the gaps, test the controls the way attackers would, and hand your auditor evidence they can trust. Not sure where to start? Answer six questions below."
        facts={[
          { label: 'Frameworks', value: String(compliance.length) },
          { label: 'Indian regulators', value: 'CERT-In, SEBI, RBI, IRDAI' },
          { label: 'VAPT evidence', value: 'Built in' },
          { label: 'Certificates', value: 'From accredited bodies' },
        ]}
        primary={{ href: '#finder', label: 'Find your frameworks' }}
        secondary={{ href: '/contact?service=' + encodeURIComponent('Compliance readiness (ISO 27001 / SOC 2 / DPDP…)'), label: 'Talk to us' }}
        visual={<ComplianceVisual name="Your programme" controls={['Obligations mapped', 'Controls implemented', 'VAPT evidence', 'Policies & training', 'Audit support']} issuer="Accredited bodies, CPA firms and regulators" />}
      />
      <Band id="finder" alt>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id="finder" eyebrow="Framework Finder" description="Six questions about your industry, markets, customers, payments, health data and AI use. You get a prioritised shortlist with a reason for each.">
              Which compliance frameworks apply to you?
            </H2>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <FrameworkFinder headingLevel="h3" />
          </div>
        </div>
      </Band>
      {groups.map((g, i) => (
        <LinkCards
          key={g.id}
          id={g.id}
          eyebrow={g.eyebrow}
          title={g.title}
          intro={g.intro}
          alt={i % 2 === 1}
          items={compliance.filter((c) => g.match.includes(c.category)).map((c) => ({ href: c.path, name: c.shortName, body: c.meta.description }))}
        />
      ))}
      <ProseSection
        id="approach"
        eyebrow="How we work"
        title="Cybersecurity compliance services built around testing, not templates"
        body={[
          'Most compliance projects fail in one of two ways: a policy pack that nobody follows, or a single pentest presented as proof of compliance. We combine both halves. Readiness work builds the governance, processes and evidence an auditor or regulator expects; offensive testing proves that the technical controls hold up.',
          'Because Indian companies usually face several frameworks at once, we map them together. One access review, one VAPT cycle and one incident process can satisfy CERT-In, DPDP, your sector regulator and ISO 27001 or SOC 2 at the same time, with evidence tagged for each.',
          'Every framework page lists the official sources we checked, so you can verify what we say. Where rules are new or still being finalised, we tell you so.',
        ]}
        glance={[
          { label: 'Readiness', value: 'Gap assessment, policies, controls' },
          { label: 'Evidence', value: 'VAPT, retests, control testing' },
          { label: 'Audit support', value: 'Through Stage 2 or fieldwork' },
          { label: 'Sources', value: 'Official references on each page' },
        ]}
      />
      <div className="border-t border-line py-12">
        <IssuerNote>Zenforce does not issue certificates or attestation reports. ISO certificates come from accredited certification bodies, SOC 1 and SOC 2 reports from licensed CPA firms, and regulatory compliance is assessed by regulators. We get you ready and support you through the audit.</IssuerNote>
      </div>
      <FaqSection faqs={faqs} title="Compliance FAQs" />
      <FinalCta title="Turn a compliance deadline into a" highlight="plan" suffix="." description="Tell us which frameworks or customer demands you face. You get a scoped readiness plan and fixed quote, usually within 24 hours." />
    </>
  )
}
