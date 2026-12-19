import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Section'
import { RedGlow } from '@/components/backgrounds/Backgrounds'
import { ParticleField } from '@/components/backgrounds/ParticleField'
import { PromptPlayground } from '@/components/mockups/PromptPlayground'
import { Scramble } from '@/components/motion/Scramble'
import { Reveal } from '@/components/motion/Reveal'

/** AI/LLM security spotlight with a mini Prompt Injection Playground. */
export function AiSpotlight() {
  return (
    <section
      aria-labelledby="ai-title"
      className="border-line bg-bg-1 relative overflow-hidden border-y py-20 md:py-28"
    >
      <ParticleField className="opacity-60" />
      <RedGlow className="top-1/3 left-1/2 h-[40rem] w-[60rem] -translate-x-1/2" intensity={0.22} />
      <div className="container-site relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Try it: prompt injection</Eyebrow>
            <h2 id="ai-title" className="mt-4 text-3xl font-bold md:text-5xl">
              Your AI can be talked into a <Scramble text="breach" className="text-red-400" />.
            </h2>
            <p className="text-text-1 mt-5 text-lg leading-relaxed">
              Chatbots, copilots and agents follow instructions, including ones hidden in a document, an email
              or a web page. I test LLM features the way attackers do, against the OWASP Top 10 for LLM
              Applications. Try the playground: attack the bot, then switch the fix on.
            </p>
            <ul className="text-text-1 mt-6 space-y-2 text-[0.95rem]">
              {[
                'Direct and indirect prompt injection',
                'Data leakage through RAG and vector stores',
                'Tool, agent and MCP permission abuse',
                'System prompt and secret extraction',
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-red-500" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/ai-security/llm-penetration-testing" arrow>
                LLM pentesting
              </Button>
              <Button href="/ai-security" variant="ghost">
                AI security hub
              </Button>
            </div>
          </Reveal>
          <Reveal className="min-w-0 lg:col-span-8" delay={0.1}>
            <PromptPlayground compact />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
