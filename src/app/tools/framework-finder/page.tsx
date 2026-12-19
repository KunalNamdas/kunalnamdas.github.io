import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { questions } from '@/lib/framework-finder'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { Band, H2, IssuerNote, PageHero, ProseSection } from '@/components/landing/blocks'
import { FrameworkFinder } from '@/components/tools/FrameworkFinder'
import { ComplianceVisual } from '@/components/landing/visuals'

export const metadata: Metadata = pageMetadata({
  title: 'Compliance Framework Finder | Free Tool | Zenforce',
  description: 'Free compliance framework finder: answer six questions and see which of ISO 27001, SOC 2, DPDP, CERT-In, SEBI, RBI, IRDAI, PCI DSS or HIPAA likely apply to you.',
  path: '/tools/framework-finder',
  ogImage: '/og/tools/framework-finder',
})

const faqs = [
  { question: 'Is the Framework Finder legal advice?', answer: 'No. It applies simple rules to your answers to produce a shortlist. Applicability depends on details such as your licence category, contracts and data flows, which we confirm on a call or your counsel confirms.' },
  { question: 'What do the labels mean?', answer: '"Likely required" means a law or regulator probably applies to you by sector or activity. "Expected by customers" means buyers commonly ask for it. "Worth considering" means it would strengthen your position or simplify the rest.' },
  { question: 'Do you store my answers?', answer: 'No. The Finder runs entirely in your browser. Answers are only sent if you choose to book a call, as part of the contact link.' },
  { question: 'Why does it always suggest a gap assessment?', answer: 'Because it is the cheapest way to confirm what applies and to plan overlapping frameworks together. You can skip it if you already know your obligations.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Compliance', path: '/compliance' },
          { name: 'Framework Finder', path: '/tools/framework-finder' },
        ]}
        eyebrow="Free tool · 2 minutes"
        title="Compliance framework finder for Indian and global teams"
        highlight="framework finder"
        intro="Our compliance framework finder asks six questions about your industry, markets, customers, card payments, health data and AI use. It returns a prioritised shortlist of the regulations and standards that likely apply, with a reason for each and a link to the detailed guide."
        facts={[
          { label: 'Questions', value: String(questions.length) },
          { label: 'Time', value: '≈ 2 minutes' },
          { label: 'Sign-up', value: 'None' },
          { label: 'Data stored', value: 'None' },
        ]}
        primary={{ href: '#finder', label: 'Start the finder' }}
        secondary={{ href: '/compliance', label: 'Browse all frameworks' }}
        visual={<ComplianceVisual name="Shortlist" controls={['Industry', 'Markets', 'Customers', 'Card payments', 'Health data & AI']} issuer="Guidance, not legal advice" />}
      />
      <Band id="finder" alt>
        <H2 id="finder" eyebrow="Framework Finder" description="Answer each question; you can go back at any time.">
          Find the compliance frameworks that apply to you
        </H2>
        <div className="mt-10 max-w-4xl">
          <FrameworkFinder headingLevel="h3" />
        </div>
      </Band>
      <ProseSection
        id="how"
        eyebrow="How it decides"
        title="How the compliance framework finder ranks results"
        body={[
          'Sector regulators come first. A bank or NBFC sees RBI requirements, a stockbroker sees SEBI CSCRF, and an insurer or TPA sees IRDAI’s 2026 guidelines. Operating in India adds the CERT-In Directions and the DPDP Act, which apply broadly to organisations processing data and running ICT systems in India.',
          'Activities come next. Card data in your systems brings PCI DSS; US health data brings HIPAA; EU or UK customers bring GDPR. Then come the frameworks customers ask for, such as ISO 27001 for enterprise and government buyers and SOC 2 for US B2B sales.',
          'Finally, the finder suggests umbrella options such as NIST CSF 2.0, ISO 42001 for AI products, and a vendor risk programme, and always ends with a gap assessment to confirm the picture.',
        ]}
      />
      <div className="border-t border-line py-12">
        <IssuerNote>The results are guidance based on your answers, not legal advice. Certificates come from accredited bodies, SOC reports from licensed CPA firms, and regulators decide compliance.</IssuerNote>
      </div>
      <FaqSection faqs={faqs} title="Framework Finder FAQs" />
      <FinalCta title="Got your shortlist? Let’s make it a" highlight="plan" suffix="." description="Share your results and we will confirm what applies and what to do first. You get a scoped plan and fixed quote, usually within 24 hours." />
    </>
  )
}
