'use client'

import Link from '@/components/ui/SiteLink'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { mainNav } from '@/config/nav'
import { mailtoLink, site } from '@/config/site'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { getLenis } from '@/components/motion/SmoothScroll'
import { cn } from '@/lib/utils'

/** Full-screen mobile menu on a native <dialog> (focus trap, Esc, inert page). */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState<number | null>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      getLenis()?.stop()
    } else if (!open && d.open) {
      d.close()
    }
    if (!open) getLenis()?.start()
  }, [open])

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Site menu"
      onClose={onClose}
      className="bg-bg-0 text-text-1 m-0 h-dvh max-h-none w-screen max-w-none p-0 backdrop:bg-transparent open:animate-[fade-in_.2s_ease-out] lg:hidden"
    >
      <div className="flex h-full flex-col">
        <div className="container-site border-line flex h-[var(--header-h)] shrink-0 items-center justify-between border-b">
          <Link href="/" onClick={onClose} aria-label={`${site.name} home`}>
            <Logo className="h-7" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="border-line text-text-0 grid h-10 w-10 place-items-center rounded-full border"
          >
            <Icon name="close" />
          </button>
        </div>

        <nav aria-label="Mobile" className="container-site flex-1 overflow-y-auto py-4" data-lenis-prevent>
          <ul className="divide-line divide-y">
            {mainNav.map((item, i) => {
              const isOpen = expanded === i
              return (
                <m.li
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mm-${i}`}
                    onClick={() => setExpanded(isOpen ? null : i)}
                    className="font-display text-text-0 flex w-full items-center justify-between py-4 text-left text-2xl font-semibold"
                  >
                    {item.label}
                    <Icon
                      name="chevron"
                      className={cn('h-5 w-5 transition-transform', isOpen && 'rotate-180 text-red-400')}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={`mm-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-5 pb-5">
                          {item.groups.map((g) => (
                            <div key={g.title}>
                              <p className="text-text-2 mb-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase">
                                {g.title}
                              </p>
                              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                                {g.links.map((l) => (
                                  <li key={l.href + l.label}>
                                    <Link
                                      href={l.href}
                                      onClick={onClose}
                                      className="text-text-1 hover:text-text-0 flex items-center gap-2 rounded-lg py-2 text-[0.95rem]"
                                    >
                                      <span aria-hidden className="h-1 w-1 rounded-full bg-red-500" />
                                      {l.label}
                                      {l.badge && (
                                        <span className="font-mono text-[0.6rem] text-red-400 uppercase">
                                          {l.badge}
                                        </span>
                                      )}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          <Link
                            href={item.href}
                            onClick={onClose}
                            className="inline-flex items-center gap-2 text-sm font-medium text-red-400"
                          >
                            View all {item.label.toLowerCase()} <Icon name="arrow" className="h-4 w-4" />
                          </Link>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </m.li>
              )
            })}
          </ul>
        </nav>

        <div className="container-site border-line shrink-0 space-y-3 border-t py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Button href="/contact" className="w-full" arrow>
            Let&rsquo;s Talk
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <Button href={mailtoLink('Security engagement enquiry')} variant="ghost" size="sm">
              <Icon name="mail" className="h-4 w-4" /> Email
            </Button>
            {site.socials.linkedin && (
              <Button href={site.socials.linkedin} variant="ghost" size="sm">
                <Icon name="linkedin" className="h-4 w-4" /> LinkedIn
              </Button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}
