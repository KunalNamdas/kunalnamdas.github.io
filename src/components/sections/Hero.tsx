import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Magnetic } from '@/components/motion/Magnetic'
import { RoleRotator } from '@/components/motion/RoleRotator'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { GlobeSvg } from '@/components/three/GlobeSvg'
import { HeroVisual } from '@/components/three/HeroVisual'
import { heroRoles } from '@/data/home'
import { site } from '@/config/site'
import { TerminalCard } from './TerminalCard'

const trust = ['AI & LLM security first', 'Manual-first testing', 'Free retest', 'NDA by default']

/**
 * Homepage hero. The <h1> is server-rendered, static and visible on first
 * paint (LCP rule); only the role line below it animates.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-[var(--header-h)]">
      <GridBackground />
      <RedGlow className="top-[10%] right-[-15%] h-[42rem] w-[42rem]" intensity={0.28} />
      <div
        aria-hidden
        className="to-bg-0 absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent"
      />

      <div className="container-site relative grid grid-cols-1 items-center gap-10 pt-10 pb-16 md:pt-16 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-12 lg:gap-6 lg:py-12">
        <div className="lg:col-span-7">
          <p className="text-text-1 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/[0.07] px-3 py-1 font-mono text-[0.7rem]">
            <span
              aria-hidden
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 shadow-[0_0_8px_var(--red-400)]"
            />
            Available for AI security &amp; red team engagements
          </p>

          <h1 id="hero-title" className="mt-6">
            <span className="block font-mono text-[0.7rem] leading-5 font-medium tracking-[0.16em] text-red-400 uppercase sm:text-xs md:text-sm md:tracking-[0.2em]">
              {site.name} · AI &amp; LLM Security · Red Teaming · Pentesting
            </span>
            <span className="mt-5 block text-[2.6rem] leading-[1.02] font-bold tracking-[-0.03em] sm:text-6xl md:mt-6 lg:text-7xl xl:text-[5.25rem]">
              Securing AI. <span className="text-gradient-red">Simulating adversaries.</span>
            </span>
          </h1>

          <p className="text-text-1 mt-5 font-mono text-sm md:text-base">
            <span className="text-success">kunal@kn</span>
            <span className="text-text-2">:~$ </span>
            <span className="text-text-2">whoami → </span>
            <RoleRotator roles={heroRoles} className="text-text-0" />
          </p>

          <p className="text-text-1 mt-5 max-w-xl text-base leading-relaxed md:text-lg">
            I break LLM apps, AI agents, RAG pipelines and MCP integrations before attackers do, and bring the
            same mindset to red teaming and web, API, network and cloud penetration testing. You get proof of
            impact, fixes your engineers can ship, and a retest.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Magnetic className="block sm:inline-block">
              <Button href="/contact" size="lg" arrow className="w-full sm:w-auto">
                Let&rsquo;s Talk
              </Button>
            </Magnetic>
            <Button href="/ai-security" size="lg" variant="ghost" className="w-full sm:w-auto">
              Explore AI Security
            </Button>
          </div>

          <ul
            className="text-text-1 mt-8 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[0.8rem] sm:flex sm:flex-wrap sm:gap-x-6 sm:text-sm"
            aria-label="What every engagement includes"
          >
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
          <TerminalCard className="relative z-10 -mt-14 sm:mx-auto sm:max-w-md lg:absolute lg:-bottom-6 lg:-left-16 lg:mt-0 lg:w-[23rem] xl:-left-24" />
        </div>
      </div>
    </section>
  )
}
