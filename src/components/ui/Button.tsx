import Link from '@/components/ui/SiteLink'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'link'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium tracking-tight transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-offset-4'

const variants: Record<Variant, string> = {
  primary:
    'bg-red-500 text-white shadow-[0_0_0_1px_rgb(255_46_46/0.4),0_8px_30px_-8px_var(--red-glow)] hover:bg-red-400 hover:shadow-[0_0_0_1px_rgb(255_46_46/0.7),0_10px_40px_-6px_rgb(255_46_46/0.6)]',
  secondary: 'bg-text-0 text-bg-0 hover:bg-white',
  ghost:
    'border border-line-strong bg-white/[0.02] text-text-0 backdrop-blur-sm hover:border-red-400/60 hover:bg-red-500/10',
  link: 'rounded-none px-0! text-text-0 underline-offset-4 hover:text-red-400 hover:underline',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-[0.95rem]',
  lg: 'h-13 px-8 text-base',
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode; arrow?: boolean }

type AsLink = Common & { href: string } & Omit<ComponentProps<typeof Link>, 'href' | 'className' | 'children'>
type AsButton = Common & { href?: undefined } & Omit<ComponentProps<'button'>, 'className' | 'children'>

function Inner({ children, variant, arrow }: { children: ReactNode; variant: Variant; arrow?: boolean }) {
  return (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden
          className="group-hover/btn:animate-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
      )}
      <span className="relative z-[1] inline-flex items-center gap-2">
        {children}
        {arrow && (
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
          >
            <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        )}
      </span>
    </>
  )
}

export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', size = 'md', className, children, arrow, ...rest } = props
  const cls = cn(base, variants[variant], variant !== 'link' && sizes[size], className)
  if (rest.href !== undefined) {
    const { href, ...linkRest } = rest as AsLink
    const external = /^(https?:|mailto:|tel:)/.test(href)
    if (external) {
      return (
        <a
          href={href}
          className={cls}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <Inner variant={variant} arrow={arrow}>
            {children}
          </Inner>
        </a>
      )
    }
    return (
      <Link href={href} className={cls} {...linkRest}>
        <Inner variant={variant} arrow={arrow}>
          {children}
        </Inner>
      </Link>
    )
  }
  const { type = 'button', ...btnRest } = rest as AsButton
  return (
    <button type={type} className={cls} {...btnRest}>
      <Inner variant={variant} arrow={arrow}>
        {children}
      </Inner>
    </button>
  )
}
