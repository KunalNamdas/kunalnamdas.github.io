import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('container-site', className)} {...props} />
}

export function Section({
  className,
  tone = 'default',
  ...props
}: ComponentProps<'section'> & { tone?: 'default' | 'raised' }) {
  return (
    <section
      className={cn('relative py-20 md:py-28', tone === 'raised' && 'bg-bg-1', className)}
      {...props}
    />
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-red-400 uppercase',
        className,
      )}
    >
      <span aria-hidden className="h-px w-6 bg-red-500" />
      {children}
    </p>
  )
}

type HeadingProps = {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: H = 'h2',
  className,
}: HeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center [&>p:first-child]:justify-center',
        className,
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <H className={cn('mt-4 text-3xl font-bold md:text-5xl', H === 'h1' && 'text-4xl md:text-6xl')}>
        {title}
      </H>
      {description && <p className="text-text-1 mt-5 text-lg leading-relaxed">{description}</p>}
    </div>
  )
}
