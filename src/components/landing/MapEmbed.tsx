'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'

/**
 * Click-to-load Google Map (spec 11.4): nothing from Google loads until the
 * visitor asks for it, which keeps LCP and privacy intact.
 */
export function MapEmbed({ query, label }: { query: string; label: string }) {
  const [on, setOn] = useState(false)
  if (on) {
    return (
      <iframe
        title={`Map: ${label}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`}
        className="aspect-[4/3] w-full rounded-2xl border border-line"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }
  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      className="group grid aspect-[4/3] w-full place-items-center rounded-2xl border border-dashed border-line-strong bg-bg-0 text-center transition-colors hover:border-red-400/60"
    >
      <span>
        <Icon name="pin" className="mx-auto h-7 w-7 text-red-400" />
        <span className="mt-3 block font-medium text-text-0">Load the map</span>
        <span className="mt-1 block text-xs text-text-2">Loads Google Maps. Nothing is shared until you click.</span>
      </span>
    </button>
  )
}
