'use client'

import { useRef } from 'react'
import { steps } from '@/data/home'
import { Icon } from '@/components/ui/Icon'
import { Eyebrow } from '@/components/ui/Section'
import { useLazyGsap } from '@/lib/gsap'

/**
 * Section 8.8: the 7-step process.
 * Desktop: pinned, horizontally scrolling track with a red progress line.
 * Mobile / reduced motion: vertical list whose progress line fills on scroll.
 */
export function ProcessTimeline() {
  const root = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLOListElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const vbar = useRef<HTMLDivElement>(null)

  useLazyGsap(root, ({ gsap, ScrollTrigger }) => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const t = track.current!
      const distance = () => t.scrollWidth - window.innerWidth + 96
      const cards = gsap.utils.toArray<HTMLElement>('[data-step]', t)
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            gsap.set(bar.current, { scaleX: self.progress })
            const idx = Math.min(cards.length - 1, Math.floor(self.progress * cards.length))
            cards.forEach((c, i) => c.toggleAttribute('data-active', i <= idx))
          },
        },
      })
      return () => tween.kill()
    })
    mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
      const st = ScrollTrigger.create({
        trigger: track.current,
        start: 'top 70%',
        end: 'bottom 60%',
        scrub: true,
        onUpdate: (self) => gsap.set(vbar.current, { scaleY: self.progress }),
      })
      gsap.utils
        .toArray<HTMLElement>('[data-step]', track.current)
        .forEach((c) =>
          ScrollTrigger.create({
            trigger: c,
            start: 'top 70%',
            onEnter: () => c.setAttribute('data-active', ''),
            onLeaveBack: () => c.removeAttribute('data-active'),
          }),
        )
      return () => st.kill()
    })
    return () => mm.revert()
  })

  return (
    <section
      ref={root}
      id="process"
      aria-labelledby="process-title"
      className="border-line bg-bg-1 relative border-y"
    >
      <div
        ref={pin}
        className="relative overflow-hidden py-20 md:py-28 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0"
      >
        <div className="container-site">
          <Eyebrow>How I work</Eyebrow>
          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 id="process-title" className="max-w-2xl text-3xl font-bold md:text-5xl">
              Seven steps. No black box.
            </h2>
            <p className="text-text-1 max-w-md">
              From the first call to verified fixes. You always know what I am testing, what I found and what
              is fixed.
            </p>
          </div>
        </div>

        <div className="relative mt-12 lg:mt-16">
          {/* desktop progress line */}
          <div aria-hidden className="bg-line absolute top-0 right-0 left-0 hidden h-px lg:block">
            <div
              ref={bar}
              className="h-full origin-left scale-x-0 bg-gradient-to-r from-red-700 via-red-500 to-red-400 shadow-[0_0_12px_var(--red-glow)]"
            />
          </div>
          {/* mobile progress line */}
          <div
            aria-hidden
            className="bg-line absolute top-0 bottom-0 left-[calc(1.25rem+1.25rem)] w-px md:left-[calc(2rem+1.25rem)] lg:hidden"
          >
            <div
              ref={vbar}
              className="h-full origin-top scale-y-0 bg-gradient-to-b from-red-700 via-red-500 to-red-400"
            />
          </div>

          <ol
            ref={track}
            className="relative flex flex-col gap-6 px-5 md:px-8 lg:flex-row lg:gap-6 lg:pt-10 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:will-change-transform"
          >
            {steps.map((s) => (
              <li
                key={s.n}
                data-step
                className="group/step relative flex gap-5 lg:w-[24rem] lg:shrink-0 lg:flex-col lg:gap-0"
              >
                <span
                  aria-hidden
                  className="border-line-strong bg-bg-1 text-text-2 relative z-[1] grid h-10 w-10 shrink-0 place-items-center rounded-full border font-mono text-xs transition-all duration-500 group-data-[active]/step:border-red-500 group-data-[active]/step:bg-red-500 group-data-[active]/step:text-white group-data-[active]/step:shadow-[0_0_24px_var(--red-glow)] lg:absolute lg:-top-[3.75rem]"
                >
                  {s.n}
                </span>
                <div className="border-line bg-bg-2/80 flex-1 rounded-2xl border p-6 transition-colors duration-500 group-data-[active]/step:border-red-500/40 lg:min-h-64 lg:p-8">
                  <Icon
                    name={s.icon}
                    className="text-text-2 h-7 w-7 transition-colors duration-500 group-data-[active]/step:text-red-400"
                  />
                  <h3 className="mt-5 text-2xl font-semibold">{s.title}</h3>
                  <p className="text-text-1 mt-3 leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
            <li aria-hidden className="hidden lg:block lg:w-[20vw] lg:shrink-0" />
          </ol>
        </div>
      </div>
    </section>
  )
}
