import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { Title } from '@/components/landing/blocks'
import type { Crumb } from '@/lib/schema'

/** Compact hero for blog listings (hub, category, tag, author). */
export function BlogHeader({
  crumbs,
  eyebrow,
  title,
  highlight,
  intro,
  children,
}: {
  crumbs: Crumb[]
  eyebrow: string
  title: string
  highlight?: string
  intro: string
  children?: ReactNode
}) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden pt-[var(--header-h)]">
      <GridBackground />
      <RedGlow className="top-0 right-[-20%] h-[34rem] w-[34rem]" intensity={0.22} />
      <div className="container-site relative pt-8 pb-12 md:pt-12 md:pb-16">
        <Breadcrumbs items={crumbs} />
        <p className="mt-8 font-mono text-xs font-medium tracking-[0.18em] text-red-400 uppercase">
          {eyebrow}
        </p>
        <h1
          id="page-title"
          className="mt-4 max-w-4xl text-[2.2rem] leading-[1.06] font-bold tracking-[-0.025em] sm:text-5xl lg:text-[3.4rem]"
        >
          <Title title={title} highlight={highlight} />
        </h1>
        <p className="text-text-1 mt-6 max-w-2xl text-base leading-relaxed md:text-lg">{intro}</p>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  )
}
