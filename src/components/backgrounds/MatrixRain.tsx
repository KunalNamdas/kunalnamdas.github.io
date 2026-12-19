'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/** Sparse red "matrix" rain. Use sparingly (spec 9). Pauses off-screen; off for reduced motion. */
export function MatrixRain({
  className,
  fontSize = 14,
  fade = 0.08,
}: {
  className?: string
  fontSize?: number
  fade?: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const chars = 'KUNALNAMDAS0123456789<>/{}[]#$'.split('')
    let w = 0,
      h = 0,
      drops: number[] = [],
      raf = 0,
      last = 0,
      visible = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drops = Array.from({ length: Math.ceil(w / fontSize) }, () => Math.random() * -50)
    }
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw)
      if (t - last < 55) return // ~18fps is plenty for this effect
      last = t
      ctx.fillStyle = `rgba(5, 5, 5, ${fade})`
      ctx.fillRect(0, 0, w, h)
      ctx.font = `${fontSize}px ui-monospace, monospace`
      drops.forEach((y, i) => {
        const ch = chars[Math.floor(Math.random() * chars.length)]!
        ctx.fillStyle = Math.random() > 0.975 ? '#ffffff' : 'rgba(255, 46, 46, 0.75)'
        ctx.fillText(ch, i * fontSize, y * fontSize)
        drops[i] = y * fontSize > h && Math.random() > 0.975 ? 0 : y + 1
      })
    }
    const start = () => {
      cancelAnimationFrame(raf)
      if (visible && !document.hidden) raf = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting
      start()
    })
    const ro = new ResizeObserver(resize)
    const onVis = () => start()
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
  }, [fontSize, fade])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    />
  )
}
