import type { Metadata } from 'next'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { projectsSchema } from '@/lib/schema'
import { formatMonth, projectCategories, projects } from '@/data/projects'
import { Band, H2, LinkCards, PageHero } from '@/components/landing/blocks'
import { Frame } from '@/components/landing/visuals'
import { ProjectExplorer } from '@/components/projects/ProjectExplorer'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { Button } from '@/components/ui/Button'

const path = '/projects'

export const metadata: Metadata = pageMetadata({
  title: 'Open-Source Security Projects | Kunal Namdas',
  description:
    'Open-source AI security research, attack maps, pentest methodology and offensive tools by Kunal Namdas: LLM, agentic AI, RAG, AWS, recon and web exploitation.',
  path,
  ogImage: '/og/projects.png',
})

const recent = [...projects].sort((a, b) => b.created.localeCompare(a.created)).slice(0, 6)

const faqs = [
  {
    question: 'Can I use these projects in my own testing?',
    answer:
      'Yes, within each repository’s licence, and only against systems you own or have written permission to test. The attack maps and methodologies are meant to make manual testing more structured, not to replace authorisation.',
  },
  {
    question: 'Which projects are about AI and LLM security?',
    answer:
      'AI-APPLICATION-ATTACK-MAPS covers seven kinds of AI system, from agentic AI and chatbots to computer vision and speech. AI-LLM-Application holds architecture flows and pentest methodology for LLM apps, agents and RAG pipelines.',
  },
  {
    question: 'How do I report a problem or suggest an improvement?',
    answer:
      'Open an issue on the repository. For anything sensitive, use the contact details on the responsible disclosure page instead.',
  },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Projects', path }]}
        eyebrow="Open source"
        title="Security research and tools I publish in the open"
        highlight="in the open"
        intro="Attack maps for AI systems, pentest methodology for LLM apps, agents, RAG and AWS, and the recon and exploitation tools I built along the way. Everything here is public on GitHub, so you can read exactly how I think about testing before we ever talk."
        facts={[
          { label: 'Featured', value: String(projects.filter((p) => p.featured).length) },
          { label: 'Areas', value: String(projectCategories.length) },
          { label: 'Lead area', value: 'AI security' },
          { label: 'Languages', value: 'Python · JS' },
        ]}
        primary={{ href: site.socials.github ?? '/contact', label: 'Follow on GitHub' }}
        secondary={{ href: '/research', label: 'Read the research' }}
        visual={
          <figure aria-label="Most recent repositories, newest first">
            <Frame label="ls -t ~/github">
              <ol className="space-y-2.5 font-mono text-xs">
                {recent.map((p) => (
                  <li key={p.name} className="flex items-baseline gap-3">
                    <span aria-hidden className="shrink-0 text-red-400">
                      {p.category === 'tools' ? '▸' : '#'}
                    </span>
                    <span className="text-text-0 min-w-0 flex-1 truncate">{p.name}</span>
                    <span className="text-text-2 shrink-0">{formatMonth(p.created)}</span>
                  </li>
                ))}
              </ol>
              <p className="border-line text-text-2 mt-5 border-t pt-4 font-mono text-[0.65rem]">
                github.com/{site.handles.github}
              </p>
            </Frame>
          </figure>
        }
      />

      <Band id="projects">
        <H2
          id="projects"
          eyebrow="Repositories"
          description="Filter by area. Featured projects have the animated border; every card links to its source."
        >
          Projects by area
        </H2>
        <ProjectExplorer />
        <div className="mt-10 flex flex-wrap gap-3">
          {site.socials.github && <Button href={site.socials.github}>All repositories on GitHub</Button>}
          <Button href="/research" variant="ghost">
            Research hub
          </Button>
        </div>
      </Band>

      <LinkCards
        id="put-to-work"
        alt
        eyebrow="From repo to engagement"
        title="How this work shows up in a test"
        items={[
          {
            href: '/ai-security/llm-penetration-testing',
            name: 'LLM penetration testing',
            body: 'The AI attack maps become the test plan for your chatbot, copilot or LLM feature.',
          },
          {
            href: '/ai-security/agentic-ai-mcp-security',
            name: 'Agentic AI & MCP',
            body: 'Agent and tool-abuse paths from the methodology, tested against your real integrations.',
          },
          {
            href: '/cybersecurity/penetration-testing/cloud',
            name: 'Cloud penetration testing',
            body: 'The AWS methodology applied to your accounts: IAM, escalation and exposed services.',
          },
          {
            href: '/methodology',
            name: 'Methodology',
            body: 'The full 7-step pentest and 10-step red team process these projects feed into.',
          },
        ]}
      />

      <FaqSection faqs={faqs} title="Projects: FAQs" />
      <FinalCta />
      <JsonLd data={projectsSchema(projects)} />
    </>
  )
}
