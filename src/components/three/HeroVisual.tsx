'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

const HeroGlobe = dynamic(() => import('./HeroGlobe'), { ssr: false })

/**
 * Shows the server-rendered SVG globe immediately (also the LCP-safe poster),
 * then upgrades to the R3F scene on capable desktops after the page is idle.
 * Never loads 3D on mobile, with reduced motion, Save-Data, or < 4 CPU cores.
 */
export function HeroVisual({ fallback, className }: { fallback: ReactNode; className?: string }) {
  const [want3D, setWant3D] = useState(false)
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setTimeout(() => setReady(true), 150), [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    const capable =
      (nav.hardwareConcurrency ?? 4) >= 4 && !nav.connection?.saveData && (nav.deviceMemory ?? 8) >= 4
    if (!desktop || reduced || !capable) return
    const start = () => setWant3D(true)
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    let id: number | undefined
    const t = setTimeout(() => {
      if (w.requestIdleCallback) id = w.requestIdleCallback(start, { timeout: 2500 })
      else start()
    }, 1200)
    return () => {
      clearTimeout(t)
      if (id && 'cancelIdleCallback' in window) window.cancelIdleCallback(id)
    }
  }, [])

  return (
    <div className={cn('relative', className)}>
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-1000',
          ready ? 'opacity-0' : 'opacity-100',
        )}
      >
        {fallback}
      </div>
      {want3D && (
        <div
          className={cn(
            'absolute inset-0 transition-opacity duration-1000',
            ready ? 'opacity-100' : 'opacity-0',
          )}
        >
          <HeroGlobe onReady={onReady} />
        </div>
      )}
      {ready && (
        <p className="text-text-2 pointer-events-none absolute right-2 bottom-2 font-mono text-[0.65rem] tracking-widest uppercase">
          Drag to rotate
        </p>
      )}
    </div>
  )
}
