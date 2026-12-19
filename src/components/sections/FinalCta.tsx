import { ContactChannels } from '@/components/sections/ContactChannels'
import { Icon } from '@/components/ui/Icon'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { Scramble } from '@/components/motion/Scramble'

/** Full-width red-glow CTA with static contact channels. */
export function FinalCta({
  title = 'Find your weaknesses before',
  highlight = 'attackers',
  suffix = ' do.',
  description = 'Tell me what you are building: an AI product, an API, a cloud platform. You get a scoped plan and a clear proposal, usually within a day.',
}: {
  title?: string
  highlight?: string
  /** Text after the scrambled highlight word (default " do.") */
  suffix?: string
  description?: string
}) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-t border-line py-20 md:py-28">
      <GridBackground scan={false} />
      <RedGlow className="top-1/2 left-1/2 h-[44rem] w-[70rem] -translate-x-1/2 -translate-y-1/2" intensity={0.4} />
      <div className="container-site relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 id="cta-title" className="text-4xl font-bold md:text-6xl">
            {title} <Scramble text={highlight} className="text-gradient-red" />
            {suffix}
          </h2>
          <p className="mt-6 max-w-lg text-lg text-text-1">{description}</p>
          <ul className="mt-8 space-y-3 text-text-1">
            {['You talk to the tester doing the work, not a salesperson', 'Written scope and rules of engagement before any testing', 'One retest of reported findings included'].map((t) => (
              <li key={t} className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 text-red-400" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-line bg-bg-1/85 p-6 shadow-[0_40px_120px_-40px_rgb(225_6_0/0.55)] backdrop-blur-md md:p-8">
          <p className="mb-6 font-display text-xl font-semibold text-text-0">Start a conversation</p>
          <ContactChannels compact />
        </div>
      </div>
    </section>
  )
}
