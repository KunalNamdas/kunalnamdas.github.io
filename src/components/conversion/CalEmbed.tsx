'use client'

import { useEffect, useState } from 'react'
import { track } from '@/lib/analytics'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/config/site'

const LINK = process.env.NEXT_PUBLIC_CAL_LINK || ''

function provider(url: URL): 'calendly' | 'cal' | 'other' {
  if (url.hostname.endsWith('calendly.com')) return 'calendly'
  if (url.hostname === 'cal.com' || url.hostname.endsWith('.cal.com')) return 'cal'
  return 'other'
}

/** Inline-embed URL for Cal.com or Calendly, themed to match the site. */
function embedUrl(raw: string): string | null {
  try {
    const u = new URL(raw)
    const p = provider(u)
    if (p === 'calendly') {
      u.searchParams.set('embed_domain', location.hostname)
      u.searchParams.set('embed_type', 'Inline')
      u.searchParams.set('hide_gdpr_banner', '1')
      u.searchParams.set('background_color', '0a0a0a')
      u.searchParams.set('text_color', 'f5f5f5')
      u.searchParams.set('primary_color', 'e10600')
    } else if (p === 'cal') {
      u.searchParams.set('embed', '')
      u.searchParams.set('embedType', 'inline')
      u.searchParams.set('theme', 'dark')
      u.searchParams.set('layout', 'month_view')
    }
    return u.toString()
  } catch {
    return null
  }
}

/**
 * "Free 30-min scoping call" booking (spec 12). Click-to-load: nothing from
 * the scheduling provider loads until the visitor asks for it. Without
 * NEXT_PUBLIC_CAL_LINK it offers to arrange a call by email instead.
 */
export function CalEmbed() {
  const [open, setOpen] = useState(false)
  const [src, setSrc] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const onMessage = (e: MessageEvent) => {
      let host = ''
      try {
        host = new URL(e.origin).hostname
      } catch {
        return
      }
      const d = e.data as { event?: string; type?: string; originator?: string } | null
      if (!d || typeof d !== 'object') return
      const calendly = host.endsWith('calendly.com') && d.event === 'calendly.event_scheduled'
      const cal = (host === 'cal.com' || host.endsWith('.cal.com')) && d.originator === 'CAL' && d.type === 'bookingSuccessful'
      if (calendly || cal) track('calendar_booked', { provider: calendly ? 'calendly' : 'cal' })
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [open])

  if (!LINK) {
    return (
      <div className="rounded-2xl border border-dashed border-line-strong bg-bg-0 p-6">
        <p className="font-medium text-text-0">Prefer to talk first?</p>
        <p className="mt-2 text-sm leading-relaxed text-text-1">Send the form, or email us with two or three times that suit you, and we’ll set up a 30-minute scoping call with a tester.</p>
        <a
          href={`mailto:${site.email.sales}?subject=${encodeURIComponent('Scoping call request')}`}
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-red-400 hover:underline"
        >
          <Icon name="mail" className="h-4 w-4" /> Request a call by email
        </a>
      </div>
    )
  }

  if (open && src) {
    return (
      <div>
        <iframe title="Book a free 30-minute scoping call" src={src} className="h-[44rem] w-full rounded-2xl border border-line bg-bg-0" loading="lazy" />
        <a href={LINK} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs text-text-2 hover:text-text-0">
          Calendar not loading? Open it in a new tab <Icon name="external" className="h-3 w-3" />
        </a>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => {
        setSrc(embedUrl(LINK))
        setOpen(true)
        track('calendar_open', { location: 'contact' })
      }}
      className="group grid w-full place-items-center rounded-2xl border border-dashed border-line-strong bg-bg-0 px-6 py-10 text-center transition-colors hover:border-red-400/60"
    >
      <span>
        <Icon name="phone" className="mx-auto h-7 w-7 text-red-400" />
        <span className="mt-3 block font-display text-lg font-semibold text-text-0">Book a free 30-minute scoping call</span>
        <span className="mt-1 block text-sm text-text-1">Pick a time with a tester, not a salesperson.</span>
        <span className="mt-3 block text-xs text-text-2">Loads our scheduling calendar. Nothing is shared until you click.</span>
      </span>
    </button>
  )
}
