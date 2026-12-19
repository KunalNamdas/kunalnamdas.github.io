import { useId } from 'react'
import geometry from './geometry.json'
import { cn } from '@/lib/utils'

const { mark, wordmark, full } = geometry

type Tone = 'brand' | 'white' | 'mono'

const toneColors: Record<Tone, { mark: string; word: string; accent: string }> = {
  brand: { mark: 'var(--red-500)', word: 'var(--text-0)', accent: 'var(--red-500)' },
  white: { mark: '#fff', word: '#fff', accent: '#fff' },
  mono: { mark: 'currentColor', word: 'currentColor', accent: 'currentColor' },
}

export function MarkShape({ fill, maskId }: { fill: string; maskId: string }) {
  return (
    <>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="#fff" />
          <path d={mark.bars} stroke="#000" strokeWidth={mark.cutWidth} />
          <path d={mark.slash} stroke="#000" strokeWidth={mark.cutWidth} />
        </mask>
      </defs>
      <path d={mark.shield} fill={fill} mask={`url(#${maskId})`} />
    </>
  )
}

export function WordmarkShape({ color, accent }: { color: string; accent: string }) {
  return (
    <>
      {wordmark.letters.map((l, i) => (
        <g key={i} transform={`translate(${l.x} 0)`}>
          {l.parts.map((p, j) => {
            const c = 'accent' in p && p.accent ? accent : color
            return p.mode === 'fill' ? (
              <path key={j} d={p.d} fill={c} />
            ) : (
              <path key={j} d={p.d} fill="none" stroke={c} strokeWidth={wordmark.stroke} />
            )
          })}
        </g>
      ))}
    </>
  )
}

type LogoProps = { className?: string; tone?: Tone; title?: string }

/** Shield + KN mark only. */
export function LogoMark({ className, tone = 'brand', title = 'Kunal Namdas' }: LogoProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox={mark.viewBox} className={cn('h-8 w-8', className)} role="img" aria-label={title}>
      <MarkShape fill={toneColors[tone].mark} maskId={`m${id}`} />
    </svg>
  )
}

/** Mark + "KUNAL NAMDAS" wordmark. */
export function Logo({ className, tone = 'brand', title = 'Kunal Namdas' }: LogoProps) {
  const id = useId().replace(/:/g, '')
  const c = toneColors[tone]
  return (
    <svg viewBox={full.viewBox} className={cn('h-8 w-auto', className)} role="img" aria-label={title}>
      <MarkShape fill={c.mark} maskId={`f${id}`} />
      <g transform={`translate(${full.wordmarkX} ${full.wordmarkY}) scale(${full.wordmarkScale})`}>
        <WordmarkShape color={c.word} accent={c.accent} />
      </g>
    </svg>
  )
}
