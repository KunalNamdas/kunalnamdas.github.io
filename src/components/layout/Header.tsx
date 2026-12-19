'use client'

import Link from '@/components/ui/SiteLink'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { mainNav, type MegaMenu } from '@/config/nav'
import { site, telLink, formatPhone } from '@/config/site'
import { AnimatedLogo } from '@/components/brand/AnimatedLogo'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
import { Magnetic } from '@/components/motion/Magnetic'
import { MobileMenu } from './MobileMenu'
import { cn } from '@/lib/utils'

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const tel = telLink()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close everything on navigation
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset menus when the route changes
    setOpenIdx(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (openIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const btn = navRef.current?.querySelector<HTMLButtonElement>(`[data-menu-trigger="${openIdx}"]`)
        setOpenIdx(null)
        btn?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenIdx(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [openIdx])

  const openWithIntent = useCallback((i: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenIdx(i)
  }, [])
  const closeWithDelay = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenIdx(null), 140)
  }, [])

  const active = openIdx !== null ? mainNav[openIdx] : null

  return (
    <>
      <header
        ref={navRef}
        onPointerLeave={closeWithDelay}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenIdx(null)
        }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled || openIdx !== null
            ? 'border-b border-line/80 bg-bg-0/75 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="shrink-0 rounded-md" aria-label="Zenforce home">
            <AnimatedLogo className="h-7 md:h-8" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item, i) => (
                <li key={item.label} onPointerEnter={() => openWithIntent(i)}>
                  <button
                    type="button"
                    data-menu-trigger={i}
                    aria-expanded={openIdx === i}
                    aria-controls="mega-panel"
                    onClick={() => setOpenIdx(openIdx === i ? null : i)}
                    className={cn(
                      'flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors',
                      openIdx === i || pathname.startsWith(item.href)
                        ? 'text-text-0'
                        : 'text-text-1 hover:text-text-0',
                    )}
                  >
                    {item.label}
                    <Icon
                      name="chevron"
                      className={cn('h-3.5 w-3.5 transition-transform duration-300', openIdx === i && 'rotate-180 text-red-400')}
                    />
                  </button>
                </li>
              ))}
            </ul>
            <AnimatePresence>
              {active && (
                <m.div
                  id="mega-panel"
                  key="mega"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  onPointerEnter={() => openIdx !== null && openWithIntent(openIdx)}
                  className="absolute inset-x-0 top-full hidden border-b border-line bg-bg-0 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.8)] lg:block"
                >
                  <MegaPanel menu={active} />
                </m.div>
              )}
            </AnimatePresence>
          </nav>

          <div className="flex items-center gap-2">
            {tel && site.phone && (
              <a
                href={tel}
                className="hidden h-10 w-10 place-items-center rounded-full border border-line text-text-1 transition-colors hover:border-red-400/60 hover:text-text-0 lg:grid"
                aria-label={`Call Zenforce on ${formatPhone(site.phone)}`}
              >
                <Icon name="phone" className="h-4 w-4" />
              </a>
            )}
            <Magnetic className="hidden sm:inline-block">
              <Button href="/contact" size="sm" className="h-10 px-5">
                Get a Quote
              </Button>
            </Magnetic>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-text-0 lg:hidden"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>

      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}

function MegaPanel({ menu }: { menu: MegaMenu }) {
  const cols = menu.groups.length
  return (
    <div className="container-site grid grid-cols-12 gap-8 py-8">
      <div className={cn('grid gap-8', menu.feature ? 'col-span-8' : 'col-span-12', cols >= 3 ? 'grid-cols-3' : cols === 2 ? 'grid-cols-2' : 'grid-cols-1')}>
        {menu.groups.map((g) => {
          const dense = g.links.length > 7 && cols === 1
          return (
            <div key={g.title}>
              <p className="mb-3 font-mono text-[0.7rem] tracking-[0.2em] text-text-2 uppercase">{g.title}</p>
              <ul className={cn('space-y-0.5', dense && 'grid grid-cols-3 gap-x-6 space-y-0')}>
                {g.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="group flex items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.04]"
                    >
                      {l.icon && (
                        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-bg-2 text-text-1 transition-colors group-hover:border-red-500/50 group-hover:text-red-400">
                          <Icon name={l.icon} className="h-4 w-4" />
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 text-sm font-medium text-text-0 group-hover:text-white">
                          {l.label}
                          {l.badge && <Badge variant="red" className="px-1.5 py-0 text-[0.6rem]">{l.badge}</Badge>}
                        </span>
                        {l.description && <span className="mt-0.5 block text-xs text-text-2">{l.description}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      {menu.feature && (
        <Link
          href={menu.feature.href}
          className="group spotlight relative col-span-4 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-red-500/15 via-bg-2 to-bg-1 p-6 transition-colors hover:border-red-500/50"
        >
          <span className="font-mono text-[0.7rem] tracking-[0.2em] text-red-400 uppercase">{menu.feature.eyebrow}</span>
          <span className="mt-3 block font-display text-xl font-semibold text-text-0">{menu.feature.title}</span>
          <span className="mt-2 block text-sm leading-relaxed text-text-1">{menu.feature.body}</span>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-text-0">
            {menu.feature.cta}
            <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          <span aria-hidden className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-red-500/20 blur-3xl" />
        </Link>
      )}
    </div>
  )
}
