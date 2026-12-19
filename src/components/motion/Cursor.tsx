'use client'

import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], summary, label, [data-cursor]'

/**
 * Desktop-only custom cursor: red dot + trailing ring that grows over links.
 * Disabled on touch devices and with prefers-reduced-motion.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const root = document.documentElement
    root.classList.add('has-custom-cursor')
    let x = -100,
      y = -100,
      rx = -100,
      ry = -100
    let raf = 0
    let visible = false

    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (!visible) {
        visible = true
        rx = x
        ry = y
        dot.current?.style.setProperty('opacity', '1')
        ring.current?.style.setProperty('opacity', '1')
      }
      const target = e.target as Element | null
      const hover = !!target?.closest?.(INTERACTIVE)
      ring.current?.toggleAttribute('data-hover', hover)
    }
    const leave = () => {
      visible = false
      dot.current?.style.setProperty('opacity', '0')
      ring.current?.style.setProperty('opacity', '0')
    }
    const down = () => ring.current?.setAttribute('data-down', '')
    const up = () => ring.current?.removeAttribute('data-down')

    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] hidden [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <div
        ref={dot}
        className="absolute top-0 left-0 -mt-[3px] -ml-[3px] h-1.5 w-1.5 rounded-full bg-red-400 opacity-0"
      />
      <div
        ref={ring}
        className="absolute top-0 left-0 -mt-4 -ml-4 h-8 w-8 rounded-full border border-red-400/70 opacity-0 transition-[width,height,margin,background-color,border-color,opacity] duration-200 ease-out data-[down]:scale-90 data-[hover]:-mt-7 data-[hover]:-ml-7 data-[hover]:h-14 data-[hover]:w-14 data-[hover]:border-red-400 data-[hover]:bg-red-500/10"
      />
    </div>
  )
}
