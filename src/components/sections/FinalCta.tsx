import { whatsappLink } from '@/config/site'
import { ShortLeadForm } from '@/components/forms/ShortLeadForm'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { Scramble } from '@/components/motion/Scramble'

/** Section 8.18: full-width red-glow CTA with the inline short form (+ WhatsApp when configured). */
export function FinalCta({
  title = 'Find your weaknesses before',
  highlight = 'attackers',
  suffix = ' do.',
  description = 'Tell us what you’re building. You’ll get a scoped plan and a fixed quote, usually within 24 hours.',
}: {
  title?: string
  highlight?: string
  /** Text after the scrambled highlight word (default " do.") */
  suffix?: string
  description?: string
}) {
  const wa = whatsappLink('Hi Zenforce, I’d like a quote for a security assessment.')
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
            {['Free 30-minute scoping call with a tester, not a salesperson', 'Fixed quote with a written scope', 'One retest of reported findings included'].map((t) => (
              <li key={t} className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 text-red-400" />
                {t}
              </li>
            ))}
          </ul>
          {wa && (
            <Button href={wa} variant="ghost" className="mt-8" data-event="whatsapp_click">
              <Icon name="whatsapp" className="h-4 w-4" /> Chat on WhatsApp
            </Button>
          )}
        </div>
        <div className="rounded-3xl border border-line bg-bg-1/85 p-6 shadow-[0_40px_120px_-40px_rgb(225_6_0/0.55)] backdrop-blur-md md:p-8">
          <p className="mb-6 font-display text-xl font-semibold text-text-0">Request a quote</p>
          <ShortLeadForm idPrefix="cta" />
        </div>
      </div>
    </section>
  )
}
