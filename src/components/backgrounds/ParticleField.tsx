'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

type Props = { className?: string; density?: number; variant?: 'hex' | 'binary' }

/**
 * Low-density floating hex/binary glyphs on a canvas. Pauses off-screen and
 * when the tab is hidden; DPR capped at 1.5; disabled for reduced motion.
 */
export function ParticleField({ className, density = 0.00004, variant = 'hex' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const glyphs = variant === 'hex' ? '0123456789ABCDEF'.split('') : ['0', '1']
    let w = 0,
      h = 0,
      raf = 0,
      visible = true
    let parts: { x: number; y: number; vy: number; g: string; a: number; s: number }[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.max(12, Math.floor(w * h * density))
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vy: 0.1 + Math.random() * 0.35,
        g: glyphs[Math.floor(Math.random() * glyphs.length)]!,
        a: 0.08 + Math.random() * 0.35,
        s: 9 + Math.random() * 5,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.y -= p.vy
        if (p.y < -10) {
          p.y = h + 10
          p.x = Math.random() * w
        }
        ctx.font = `${p.s}px ui-monospace, monospace`
        ctx.fillStyle = `rgba(255, 46, 46, ${p.a})`
        ctx.fillText(p.g, p.x, p.y)
      }
      raf = requestAnimationFrame(draw)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (visible && !document.hidden) raf = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting
      start()
    })
    const onVis = () => start()
    const ro = new ResizeObserver(resize)
    resize()
    io.observe(canvas)
    ro.observe(canvas)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [density, variant])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    />
  )
}
