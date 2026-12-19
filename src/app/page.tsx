import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { faqs } from '@/data/home'
import { Preloader } from '@/components/sections/Preloader'
import { Hero } from '@/components/sections/Hero'
import { ProofStrip } from '@/components/sections/ProofStrip'
import { AiSpotlight } from '@/components/sections/AiSpotlight'
import { AiAttackSurface } from '@/components/sections/AiAttackSurface'
import { AiExpertise } from '@/components/sections/AiExpertise'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { ProcessTimeline } from '@/components/sections/ProcessTimeline'
import { FindingSection } from '@/components/sections/FindingSection'
import { AttackPath } from '@/components/sections/AttackPath'
import { CaseStudyCarousel } from '@/components/sections/CaseStudyCarousel'
import { WhyMe } from '@/components/sections/WhyMe'
import { ClientReviews } from '@/components/sections/ClientReviews'
import { Recognition } from '@/components/sections/Recognition'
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

/**
 * Homepage: AI & LLM security first (hero → playground → attack surface →
 * expertise), then services and red teaming, then process and proof.
 */
export default function HomePage() {
  return (
    <>
      <Preloader />
      <Hero />
      <ProofStrip />
      <AiSpotlight />
      <AiAttackSurface />
      <AiExpertise />
      <ServicesGrid />
      {/* AttackPath and ProcessTimeline use ScrollTrigger: keep them outside cv-auto wrappers so skipped rendering cannot shift trigger positions */}
      <AttackPath />
      <ProcessTimeline />
      <div className="cv-auto">
        <FindingSection />
        <CaseStudyCarousel />
      </div>
      <div className="cv-auto">
        <ClientReviews />
      </div>
      <div className="cv-auto">
        <WhyMe />
        <Recognition />
        <ResourcesPreview />
      </div>
      <div className="cv-auto">
        <FaqSection faqs={faqs} />
        <FinalCta />
      </div>
    </>
  )
}
