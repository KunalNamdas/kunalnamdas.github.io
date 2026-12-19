import type { Metadata } from 'next'
import { has, site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { Band, CardGrid, H2, LinkCards, PageHero, ProseSection } from '@/components/landing/blocks'
import { FactsVisual } from '@/components/company/visuals'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { Icon } from '@/components/ui/Icon'
import { JsonLd } from '@/components/seo/JsonLd'
import { profilePageSchema } from '@/lib/schema'

const path = '/about'

export const metadata: Metadata = pageMetadata({
  title: 'About Kunal Namdas: AI Security & Offensive Security',
  description: 'Kunal Namdas is an offensive security specialist focused on AI and LLM security, AI red teaming and red teaming, plus web, API, network and cloud pentesting.',
  path,
  ogImage: '/og/about.png',
})

const values = [
  { title: 'Manual first', body: 'Scanners find the obvious. The findings that hurt, such as prompt injection chains, broken access control and business logic flaws, come from a person who understands your product.' },
  { title: 'Proof over opinion', body: 'Every finding comes with evidence: the prompt or request, the response, and the impact. If I cannot prove it, I report it as a risk, not a vulnerability.' },
  { title: 'Plain English', body: 'Leaders get a summary they can act on. Engineers get reproduction steps and fixes for their stack. Nobody gets a 300-page scanner export.' },
  { title: 'Honest about limits', body: 'I tell you what a test does and does not prove. A single pentest is a snapshot, not a guarantee, and a model guardrail is not a security boundary.' },
  { title: 'Fix, then retest', body: 'A report is only useful once the issues are fixed. One retest of reported findings is part of every engagement.' },
  { title: 'Confidential by default', body: 'NDA before scoping, minimum data during testing, encrypted evidence, and deletion after an agreed period. Your findings are never marketing material.' },
]

const faqs = [
  { question: 'What does Kunal Namdas specialise in?', answer: 'AI and LLM application security first: prompt injection, jailbreaks, agent and tool abuse, RAG and MCP security, and AI red teaming. Alongside that, red teaming and adversary simulation, and penetration testing for web apps, APIs, networks and cloud.' },
  { question: 'Where is Kunal based?', answer: `In ${site.location.region}, ${site.location.countryName}. Engagements are delivered remotely for teams worldwide, with calls scheduled in your time zone.` },
  { question: 'Who will actually test our systems?', answer: 'I do. You talk to the person doing the testing, from scoping through the readout call and the retest. Work is never passed to an unnamed subcontractor.' },
  { question: 'Which frameworks do you follow?', answer: 'The OWASP Top 10 for LLM Applications, MITRE ATLAS and the NIST AI RMF for AI systems; OWASP WSTG and the API Security Top 10, PTES and MITRE ATT&CK for everything else.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'About', path }]}
        eyebrow={`About ${site.name}`}
        title="An offensive security specialist who breaks AI systems before attackers do"
        highlight="breaks AI systems"
        intro={`I'm ${site.name}. I test AI and LLM applications, agents, RAG pipelines and MCP integrations the way real attackers would, with permission, and I bring the same mindset to red teaming and to web, API, network and cloud penetration testing. Then I help your team fix what I find and prove it with a retest.`}
        facts={[
          { label: 'Focus', value: 'AI & LLM security' },
          { label: 'Also', value: 'Red teaming' },
          { label: 'Retest', value: 'Included' },
          { label: 'Based in', value: `${site.location.region}, IN` },
        ]}
        primary={{ href: '/contact', label: 'Let’s talk' }}
        secondary={{ href: '/methodology', label: 'See how I work' }}
        visual={
          <FactsVisual
            label="kunal · whoami"
            aria="Kunal Namdas at a glance: AI security focus, red teaming, standards and included retest"
            rows={[
              { k: 'Primary focus', v: 'AI & LLM security', icon: 'brain' },
              { k: 'Agents & tools', v: 'Agentic AI · MCP · RAG', icon: 'agent' },
              { k: 'Adversary sim', v: 'Red teaming · AD', icon: 'target' },
              { k: 'Pentesting', v: 'Web · API · Network · Cloud', icon: 'radar' },
              { k: 'Standards', v: 'OWASP LLM · ATLAS · ATT&CK', icon: 'book' },
              { k: 'Retest', v: 'One round included', icon: 'check' },
            ]}
            foot="Securing AI. Simulating adversaries."
          />
        }
      />

      <ProseSection
        id="story"
        eyebrow="Why AI security"
        title="Why I focus on AI and LLM security"
        body={[
          'Teams are shipping chatbots, copilots and autonomous agents faster than anyone is testing them. These systems take untrusted text as input, hold access to internal data and tools, and make decisions on their own. That combination creates attack paths traditional pentests never look for: prompt injection, data exfiltration through RAG, tool and agent abuse, and insecure MCP integrations.',
          'I test AI systems the way an attacker would, by hand and with context, and I report only what I can prove. Because AI features sit on top of ordinary web apps, APIs and cloud accounts, I test those layers too, so the findings show the full attack path rather than a single prompt that misbehaves.',
          'The same offensive mindset drives my red teaming work: emulating real adversaries end to end, from initial access to objective, so your detection and response are tested against something realistic.',
        ]}
        glance={[
          { label: 'AI systems', value: 'LLM apps, chatbots, agents, RAG, MCP, copilots' },
          { label: 'Offensive', value: 'Red teaming, AD attacks, adversary simulation' },
          { label: 'Pentesting', value: 'Web, API, mobile, network, cloud' },
          { label: 'Delivery', value: 'Remote, worldwide' },
        ]}
      />

      <CardGrid id="values" eyebrow="How I work" title="Six principles behind every engagement" items={values} alt />

      {has(site.experience) && (
        <Band id="experience">
          <H2 id="experience" eyebrow="Experience" description="Roles and engagements in offensive security.">
            Experience
          </H2>
          <ol className="mt-12 space-y-4">
            {site.experience.map((x) => (
              <li key={x.role + x.company} className="rounded-2xl border border-line bg-bg-1 p-6">
                <p className="font-mono text-xs text-red-400">
                  {x.start} – {x.end}
                  {x.location ? ` · ${x.location}` : ''}
                </p>
                <p className="mt-2 text-lg font-semibold text-text-0">
                  {x.role} <span className="text-text-2">· {x.company}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-1">{x.summary}</p>
                {x.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm text-text-1">
                    {x.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </Band>
      )}

      {has(site.certifications) && (
        <Band id="certifications" alt>
          <H2 id="certifications" eyebrow="Credentials" description="Each credential links to the issuer’s verification page where one exists.">
            Certifications
          </H2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {site.certifications.map((c) => (
              <li key={c.name + (c.credentialId ?? '')} className="rounded-xl border border-line bg-bg-0 p-5">
                <p className="font-semibold text-text-0">{c.name}</p>
                <p className="mt-1 text-sm text-text-2">{c.issuer}</p>
                {c.verifyUrl && (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs text-red-400 hover:underline">
                    Verify <Icon name="external" className="h-3 w-3" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Band>
      )}

      {has(site.education) && (
        <Band id="education">
          <H2 id="education" eyebrow="Education" description="Formal education in computer engineering.">
            Education
          </H2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {site.education.map((e) => (
              <li key={e.degree} className="rounded-2xl border border-line bg-bg-1 p-6">
                <p className="font-mono text-xs text-red-400">
                  {e.start} – {e.end}
                </p>
                <p className="mt-2 font-semibold text-text-0">{e.degree}</p>
                <p className="mt-1 text-sm text-text-2">{e.school}</p>
              </li>
            ))}
          </ol>
        </Band>
      )}

      <LinkCards
        id="what-i-do"
        eyebrow="What I do"
        title="Where to go next"
        items={[
          { href: '/ai-security', name: 'AI and LLM security', body: 'Chatbots, RAG pipelines, agents and MCP tested against the OWASP Top 10 for LLM Applications.' },
          { href: '/ai-security/ai-red-teaming', name: 'AI red teaming', body: 'Adversarial testing of models and AI products: jailbreaks, misuse and harmful-output scenarios.' },
          { href: '/cybersecurity/red-teaming', name: 'Red teaming', body: 'Objective-driven adversary simulation across people, process and technology.' },
          { href: '/cybersecurity/penetration-testing', name: 'Penetration testing', body: 'Manual-first testing for web apps, APIs, mobile apps, networks and cloud.' },
          { href: '/methodology', name: 'Methodology', body: 'The steps from first call to verified fixes, and the standards behind them.' },
          { href: '/case-studies', name: 'Case studies', body: 'Illustrative engagements showing how attacks unfold and how they were fixed.' },
        ]}
      />

      <FaqSection faqs={faqs} title={`About ${site.name}: FAQs`} />
      <FinalCta />
      <JsonLd data={profilePageSchema()} />
    </>
  )
}
