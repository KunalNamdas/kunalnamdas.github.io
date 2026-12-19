'use client'

import { useEffect, useId, useState } from 'react'
import geometry from './geometry.json'
import { WordmarkShape } from './Logo'
import { cn } from '@/lib/utils'

const { mark, full } = geometry
const SEEN_KEY = 'kn-logo-drawn'

type Props = {
  className?: string
  /** Show the wordmark next to the mark */
  withWordmark?: boolean
  /** Force the draw-in even if it already played this session (styleguide/preloader) */
  forceDraw?: boolean
  title?: string
}

/**
 * Animated logo. First load of a session: shield outline draws in, fills,
 * then the K and the N are "cut" out of it. Hover: red glow pulse.
 * Reduced motion: renders the final state instantly (CSS rule in globals.css).
 */
export function AnimatedLogo({
  className,
  withWordmark = true,
  forceDraw = false,
  title = 'Kunal Namdas',
}: Props) {
  const id = useId().replace(/:/g, '')
  const [draw, setDraw] = useState(forceDraw)

  useEffect(() => {
    if (forceDraw) return
    try {
      if (!sessionStorage.getItem(SEEN_KEY)) {
        sessionStorage.setItem(SEEN_KEY, '1')
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot, client-only session check
        setDraw(true)
      }
    } catch {
      /* storage blocked: render static */
    }
  }, [forceDraw])

  const anim = (name: string, dur: number, delay: number) =>
    draw ? { animation: `${name} ${dur}s cubic-bezier(0.65,0,0.35,1) ${delay}s both` } : undefined

  return (
    <svg
      viewBox={withWordmark ? full.viewBox : mark.viewBox}
      className={cn(
        'group/logo h-8 w-auto overflow-visible transition-[filter] duration-300',
        'hover:[filter:drop-shadow(0_0_10px_var(--red-glow))_drop-shadow(0_0_2px_var(--red-400))]',
        className,
      )}
      role="img"
      aria-label={title}
    >
      <defs>
        <mask id={`am${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="#fff" />
          <path
            d={mark.bars}
            stroke="#000"
            strokeWidth={mark.cutWidth}
            pathLength={1}
            strokeDasharray={1}
            style={anim('logo-cut', 0.35, 0.75)}
          />
          <path
            d={mark.slash}
            stroke="#000"
            strokeWidth={mark.cutWidth}
            pathLength={1}
            strokeDasharray={1}
            style={anim('logo-cut', 0.3, 1.0)}
          />
        </mask>
      </defs>
      {/* Outline that draws in, then hands over to the fill */}
      <path
        d={mark.shield}
        fill="none"
        stroke="var(--red-400)"
        strokeWidth={1.2}
        pathLength={1}
        strokeDasharray={1}
        style={
          draw ? { animation: 'logo-draw-outline 0.8s cubic-bezier(0.65,0,0.35,1) both' } : { opacity: 0 }
        }
      />
      <path
        d={mark.shield}
        fill="var(--red-500)"
        mask={`url(#am${id})`}
        style={anim('logo-fill', 0.4, 0.45)}
      />
      {/* Hover pulse ring */}
      <path
        d={mark.shield}
        fill="none"
        stroke="var(--red-400)"
        strokeWidth={1}
        className="origin-center opacity-0 [transform-box:fill-box] group-hover/logo:animate-[logo-ring_1.4s_ease-out_infinite]"
      />
      {withWordmark && (
        <g transform={`translate(${full.wordmarkX} ${full.wordmarkY}) scale(${full.wordmarkScale})`}>
          <g style={anim('logo-word', 0.6, 0.9)}>
            <WordmarkShape color="var(--text-0)" accent="var(--red-500)" />
          </g>
        </g>
      )}
      <style>{`
        @keyframes logo-draw-outline { 0% { stroke-dashoffset: 1; opacity: 1 } 75% { stroke-dashoffset: 0; opacity: 1 } 100% { stroke-dashoffset: 0; opacity: 0 } }
        @keyframes logo-fill { from { opacity: 0 } to { opacity: 1 } }
        @keyframes logo-cut { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
        @keyframes logo-word { from { opacity: 0; transform: translateX(-8px) } to { opacity: 1; transform: none } }
        @keyframes logo-ring { 0% { opacity: .8; transform: scale(1) } 100% { opacity: 0; transform: scale(1.25) } }
      `}</style>
    </svg>
  )
}
