import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'relative rounded-2xl border border-line bg-bg-2/80 p-6 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.04)]',
        className,
      )}
      {...props}
    />
  )
}

export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 className={cn('text-lg font-semibold text-text-0', className)} {...props} />
}

export function CardBody({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('mt-2 text-sm leading-relaxed text-text-1', className)} {...props} />
}
