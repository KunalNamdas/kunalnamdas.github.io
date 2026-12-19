import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Wraps content with an animated conic border beam (CSS @property, GPU-cheap). */
export function BorderBeam({
  className,
  duration = 6,
  style,
  ...props
}: ComponentProps<'div'> & { duration?: number }) {
  return (
    <div
      className={cn('border-beam rounded-2xl', className)}
      style={{ ['--beam-duration' as string]: `${duration}s`, ...style }}
      {...props}
    />
  )
}
