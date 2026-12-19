'use client'

import { useRef, type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Props = ComponentProps<'div'> & { beam?: boolean }

/**
 * Card with a red radial spotlight that follows the cursor, plus an optional
 * animated conic "border beam". Updates CSS variables only (no re-renders).
 */
export function SpotlightCard({ className, beam = false, children, onPointerMove, ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current
        if (el) {
          const r = el.getBoundingClientRect()
          el.style.setProperty('--mx', `${e.clientX - r.left}px`)
          el.style.setProperty('--my', `${e.clientY - r.top}px`)
        }
        onPointerMove?.(e)
      }}
      className={cn(
        'spotlight rounded-2xl border border-line bg-bg-2/80 p-6 transition-[border-color,transform] duration-300 hover:border-line-strong',
        beam && 'border-beam',
        className,
      )}
      {...props}
    >
      <div className="relative z-[1]">{children}</div>
    </div>
  )
}
