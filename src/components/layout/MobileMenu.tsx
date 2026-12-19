'use client'

import Link from '@/components/ui/SiteLink'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { mainNav } from '@/config/nav'
import { site, telLink, whatsappLink } from '@/config/site'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { getLenis } from '@/components/motion/SmoothScroll'
import { cn } from '@/lib/utils'

/** Full-screen mobile menu on a native <dialog> (focus trap, Esc, inert page). */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState<number | null>(null)
  const tel = telLink()
  const wa = whatsappLink('Hi Zenforce, I would like to discuss a security assessment.')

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
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-bg-0 p-0 text-text-1 backdrop:bg-transparent open:animate-[fade-in_.2s_ease-out] lg:hidden"
    >
      <div className="flex h-full flex-col">
        <div className="container-site flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line">
          <Link href="/" onClick={onClose} aria-label="Zenforce home">
            <Logo className="h-7" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-text-0"
          >
            <Icon name="close" />
          </button>
        </div>

        <nav aria-label="Mobile" className="container-site flex-1 overflow-y-auto py-4" data-lenis-prevent>
          <ul className="divide-y divide-line">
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
                    className="flex w-full items-center justify-between py-4 text-left font-display text-2xl font-semibold text-text-0"
                  >
                    {item.label}
                    <Icon name="chevron" className={cn('h-5 w-5 transition-transform', isOpen && 'rotate-180 text-red-400')} />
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
                              <p className="mb-2 font-mono text-[0.7rem] tracking-[0.2em] text-text-2 uppercase">{g.title}</p>
                              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                                {g.links.map((l) => (
                                  <li key={l.href + l.label}>
                                    <Link
                                      href={l.href}
                                      onClick={onClose}
                                      className="flex items-center gap-2 rounded-lg py-2 text-[0.95rem] text-text-1 hover:text-text-0"
                                    >
                                      <span aria-hidden className="h-1 w-1 rounded-full bg-red-500" />
                                      {l.label}
                                      {l.badge && <span className="font-mono text-[0.6rem] text-red-400 uppercase">{l.badge}</span>}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          <Link href={item.href} onClick={onClose} className="inline-flex items-center gap-2 text-sm font-medium text-red-400">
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

        <div className="container-site shrink-0 space-y-3 border-t border-line py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Button href="/contact" className="w-full" arrow>
            Get a Quote
          </Button>
          {(tel || wa) && (
            <div className="grid grid-cols-2 gap-3">
              {tel && site.phone && (
                <Button href={tel} variant="ghost" size="sm">
                  <Icon name="phone" className="h-4 w-4" /> Call
                </Button>
              )}
              {wa && (
                <Button href={wa} variant="ghost" size="sm">
                  <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
