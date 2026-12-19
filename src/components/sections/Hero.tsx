import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Magnetic } from '@/components/motion/Magnetic'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { GlobeSvg } from '@/components/three/GlobeSvg'
import { HeroVisual } from '@/components/three/HeroVisual'
import { TerminalCard } from './TerminalCard'

const trust = ['Manual-first testing', 'Free retest', 'Compliance-ready reports', 'NDA by default']

/**
 * Homepage hero (spec 8.2). The <h1> is server-rendered, static and visible
 * on first paint. It is never animated in (LCP rule).
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-[var(--header-h)]">
      <GridBackground />
      <RedGlow className="top-[10%] right-[-15%] h-[42rem] w-[42rem]" intensity={0.28} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg-0" />

      <div className="container-site relative grid grid-cols-1 items-center gap-10 pt-10 pb-16 md:pt-16 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-12 lg:gap-6 lg:py-12">
        <div className="lg:col-span-7">
          <h1 id="hero-title">
            <span className="block font-mono text-[0.7rem] leading-5 font-medium tracking-[0.16em] text-red-400 uppercase sm:text-xs md:text-sm md:tracking-[0.2em]">
              VAPT &amp; Penetration Testing Company in Pune: Offensive Security, Practical Compliance
            </span>
            <span className="mt-5 block text-[2.6rem] leading-[1.02] font-bold tracking-[-0.03em] sm:text-6xl md:mt-6 lg:text-7xl xl:text-[5.25rem]">
              Built for trust.{' '}
              <span className="text-gradient-red">Tested against real attacks.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-1 md:text-lg">
            Manual-first penetration testing for web apps, APIs, cloud and AI systems. Developers get findings they can fix,
            and auditors get evidence they can accept, from a Pune team that retests every fix.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Magnetic className="block sm:inline-block">
              <Button href="/contact" size="lg" arrow className="w-full sm:w-auto" data-event="cta_click">
                Get a Free Scoping Call
              </Button>
            </Magnetic>
            <Button href="/resources/sample-security-report" size="lg" variant="ghost" className="w-full sm:w-auto">
              View Sample Report
            </Button>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[0.8rem] text-text-1 sm:flex sm:flex-wrap sm:gap-x-6 sm:text-sm" aria-label="What every engagement includes">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 text-red-400" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <HeroVisual
            className="mx-auto aspect-square w-full max-w-[22rem] sm:max-w-md lg:max-w-none lg:scale-[1.15] xl:scale-125"
            fallback={<GlobeSvg className="h-full w-full" />}
          />
          <TerminalCard className="relative z-10 -mt-14 sm:mx-auto sm:max-w-md lg:absolute lg:-bottom-6 lg:-left-16 lg:mt-0 lg:w-[22rem] xl:-left-24" />
        </div>
      </div>
    </section>
  )
}
