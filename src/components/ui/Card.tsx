import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'border-line bg-bg-2/80 relative rounded-2xl border p-6 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.04)]',
        className,
      )}
      {...props}
    />
  )
}

export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 className={cn('text-text-0 text-lg font-semibold', className)} {...props} />
}

export function CardBody({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('text-text-1 mt-2 text-sm leading-relaxed', className)} {...props} />
}
