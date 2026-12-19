import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  children: ReactNode
  className?: string
  duration?: number
  reverse?: boolean
  pauseOnHover?: boolean
  label: string
}

/** Infinite CSS marquee. Second copy is aria-hidden; pauses on hover; stops under reduced motion. */
export function Marquee({
  children,
  className,
  duration = 40,
  reverse = false,
  pauseOnHover = true,
  label,
}: Props) {
  return (
    <div
      role="region"
      aria-label={label}
      className={cn(
        'group/marquee mask-fade-x relative flex w-full min-w-0 overflow-hidden [contain:inline-size]',
        className,
      )}
      style={{ ['--marquee-duration' as string]: `${duration}s` }}
    >
      <div
        className={cn(
          'animate-marquee flex w-max shrink-0 items-center',
          reverse && '[animation-direction:reverse]',
          pauseOnHover && 'group-hover/marquee:[animation-play-state:paused]',
        )}
      >
        <div className="flex shrink-0 items-center gap-12 pr-12">{children}</div>
        <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden inert>
          {children}
        </div>
      </div>
    </div>
  )
}
