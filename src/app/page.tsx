import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { faqs } from '@/data/home'
import { Preloader } from '@/components/sections/Preloader'
import { Hero } from '@/components/sections/Hero'
import { ProofStrip } from '@/components/sections/ProofStrip'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { AiSpotlight } from '@/components/sections/AiSpotlight'
import { ComplianceSection } from '@/components/sections/ComplianceSection'
import { ProcessTimeline } from '@/components/sections/ProcessTimeline'
import { FindingSection } from '@/components/sections/FindingSection'
import { AttackPath } from '@/components/sections/AttackPath'
import { Industries } from '@/components/sections/Industries'
import { CaseStudyCarousel } from '@/components/sections/CaseStudyCarousel'
import { WhyZenforce } from '@/components/sections/WhyZenforce'
import { TrustProof } from '@/components/sections/TrustProof'
import { ResourcesPreview } from '@/components/sections/ResourcesPreview'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'

export const metadata: Metadata = pageMetadata({
  title: 'VAPT Company in Pune | Penetration Testing | Zenforce',
  description:
    'Manual-first VAPT and penetration testing from Pune for web apps, APIs, cloud and AI/LLM systems, with compliance-ready reports and a free retest. Get a quote.',
  path: '/',
})

/** Homepage: spec section 8, in order. */
export default function HomePage() {
  return (
    <>
      <Preloader />
      <Hero />
      <ProofStrip />
      <ServicesGrid />
      <AiSpotlight />
      <ComplianceSection />
      <ProcessTimeline />
      {/* Below ProcessTimeline (the only ScrollTrigger user), so skipped rendering cannot shift its trigger positions */}
      <div className="cv-auto">
        <FindingSection />
        <AttackPath />
        <Industries />
        <CaseStudyCarousel />
      </div>
      <div className="cv-auto">
        <WhyZenforce />
        <TrustProof />
        <ResourcesPreview />
      </div>
      <div className="cv-auto">
        <FaqSection faqs={faqs} />
        <FinalCta />
      </div>
    </>
  )
}
