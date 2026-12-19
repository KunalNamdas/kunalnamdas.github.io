import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { faqs } from '@/data/home'
import { Preloader } from '@/components/sections/Preloader'
import { Hero } from '@/components/sections/Hero'
import { ProofStrip } from '@/components/sections/ProofStrip'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { AiSpotlight } from '@/components/sections/AiSpotlight'
import { ProcessTimeline } from '@/components/sections/ProcessTimeline'
import { FindingSection } from '@/components/sections/FindingSection'
import { AttackPath } from '@/components/sections/AttackPath'
import { CaseStudyCarousel } from '@/components/sections/CaseStudyCarousel'
import { WhyMe } from '@/components/sections/WhyMe'
import { TrustProof } from '@/components/sections/TrustProof'
import { ResourcesPreview } from '@/components/sections/ResourcesPreview'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'

export const metadata: Metadata = pageMetadata({
  title: 'Kunal Namdas | AI & LLM Security, Red Teaming & Pentesting',
  description:
    'Kunal Namdas is an offensive security specialist: AI and LLM security testing, AI red teaming, red teaming, and web, API, network and cloud penetration testing.',
  path: '/',
  ogImage: '/og/home.png',
})

/** Homepage. Full redesign lands in Phase 2 (docs/KUNAL-WEB-PLAN.md). */
export default function HomePage() {
  return (
    <>
      <Preloader />
      <Hero />
      <ProofStrip />
      <ServicesGrid />
      <AiSpotlight />
      <ProcessTimeline />
      {/* Below ProcessTimeline (the only ScrollTrigger user), so skipped rendering cannot shift its trigger positions */}
      <div className="cv-auto">
        <FindingSection />
        <AttackPath />
        <CaseStudyCarousel />
      </div>
      <div className="cv-auto">
        <WhyMe />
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
