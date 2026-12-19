import type { Metadata } from 'next'
import { solutions } from '@/data/solutions'
import { pageMetadata } from '@/lib/seo'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { LinkCards, PageHero, ProseSection } from '@/components/landing/blocks'
import { SolutionVisual } from '@/components/landing/visuals'

export const metadata: Metadata = pageMetadata({
  title: 'Cybersecurity Solutions by Business Challenge | Zenforce',
  description: 'Cybersecurity solutions organised by the problem in front of you: launching a product, passing a security review, audit readiness, cloud growth and payments.',
  path: '/solutions',
  ogImage: '/og/solutions',
})

const faqs = [
  { question: 'How are these cybersecurity solutions different from your services?', answer: 'Services describe what we do, such as API penetration testing or a virtual CISO. Solutions start from your situation, such as a launch date or a stalled deal, and combine the services that solve it in a sensible order.' },
  { question: 'My challenge is not listed. Can you still help?', answer: 'Yes. These are the situations we hear about most. Tell us what is happening and we will suggest a plan, even if it does not match one of these pages.' },
  { question: 'Can we combine more than one?', answer: 'Often you should. A launch is usually followed by a customer security review, and both feed compliance readiness. We plan the work so each piece of testing serves more than one goal.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Solutions', path: '/solutions' }]}
        eyebrow="Solutions"
        title="Cybersecurity solutions for the problem in front of you"
        highlight="the problem in front of you"
        intro="Cybersecurity solutions should start from what is actually happening: a launch date, a buyer’s questionnaire, an audit on the calendar, a cloud bill that grew faster than its controls. Pick the situation closest to yours to see how we would approach it, how long it usually takes and which services are involved."
        facts={[
          { label: 'Challenges', value: String(solutions.length) },
          { label: 'Approach', value: 'Test, fix, retest' },
          { label: 'Quote', value: 'Fixed price' },
          { label: 'Based in', value: 'Pune, India' },
        ]}
        primary={{ href: '/contact', label: 'Talk to a specialist' }}
        secondary={{ href: '/tools/vapt-cost-estimator', label: 'Estimate the effort' }}
        visual={<SolutionVisual label="overview" keyword="cybersecurity solutions" today={['A deadline someone else set', 'Unclear which service fits', 'No evidence to show buyers']} after={['A plan matched to the situation', 'Findings fixed and retested', 'Evidence you can share']} span="your timeline" />}
      />
      <LinkCards
        id="list"
        eyebrow="Choose your challenge"
        title="Cybersecurity solutions by challenge"
        intro="Each page covers the warning signs, a typical plan and what you get at the end."
        alt
        items={solutions.map((s) => ({ href: s.path, name: s.name, body: s.meta.description }))}
      />
      <ProseSection
        id="approach"
        eyebrow="Our approach"
        title="Why we organise cybersecurity solutions around situations"
        body={[
          'Most people do not search for “grey-box API penetration testing”. They have a launch in three weeks, or a bank asking for a pentest report before it will integrate, or an investor asking who owns security. The right mix of services depends on that situation, and so does the order.',
          'Each solution page lays out a typical plan with real durations, the evidence you end up with, and the limits of what we do. We are a testing and readiness partner: certificates come from accredited bodies, SOC reports from licensed CPA firms, and we say so on every page where it matters.',
        ]}
      />
      <FaqSection faqs={faqs} title="Solutions FAQs" />
      <FinalCta />
    </>
  )
}
