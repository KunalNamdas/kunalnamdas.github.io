import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'default' | 'red' | 'outline' | 'success' | 'warning'

const variants: Record<Variant, string> = {
  default: 'border-line bg-bg-3 text-text-1',
  red: 'border-red-500/40 bg-red-500/10 text-red-400',
  outline: 'border-line-strong bg-transparent text-text-0',
  success: 'border-success/40 bg-success/10 text-success',
  warning: 'border-warning/40 bg-warning/10 text-warning',
}

export function Badge({
  className,
  variant = 'default',
  ...props
}: ComponentProps<'span'> & { variant?: Variant }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] font-medium tracking-wide uppercase',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info'

const sev: Record<Severity, { label: string; cls: string }> = {
  critical: { label: 'Critical', cls: 'border-sev-critical/50 bg-sev-critical/15 text-[#ff4d4d]' },
  high: { label: 'High', cls: 'border-sev-high/50 bg-sev-high/15 text-sev-high' },
  medium: { label: 'Medium', cls: 'border-sev-medium/50 bg-sev-medium/15 text-sev-medium' },
  low: { label: 'Low', cls: 'border-sev-low/50 bg-sev-low/15 text-[#6ea8ff]' },
  info: { label: 'Info', cls: 'border-sev-info/50 bg-sev-info/15 text-[#a1a1aa]' },
}

export function SeverityBadge({ severity, className }: { severity: Severity; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[0.7rem] font-semibold uppercase',
        sev[severity].cls,
        className,
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {sev[severity].label}
    </span>
  )
}

/** Pulsing "● LIVE" indicator. */
export function LiveBadge({ label = 'Live', className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold tracking-widest text-red-400 uppercase',
        className,
      )}
    >
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-red-400" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-400" />
      </span>
      {label}
    </span>
  )
}
