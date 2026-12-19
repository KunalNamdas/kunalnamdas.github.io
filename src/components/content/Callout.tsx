import type { ReactNode } from 'react'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

const tones = {
  note: { icon: 'shield' as IconName, cls: 'border-line bg-bg-1', iconCls: 'text-text-2' },
  fix: { icon: 'check' as IconName, cls: 'border-success/30 bg-success/[0.06]', iconCls: 'text-success' },
  risk: { icon: 'flag' as IconName, cls: 'border-red-500/30 bg-red-500/[0.06]', iconCls: 'text-red-400' },
}

/** Boxed aside for MDX articles: <Callout tone="fix" title="…">…</Callout> */
export function Callout({
  tone = 'note',
  title,
  children,
}: {
  tone?: keyof typeof tones
  title?: string
  children: ReactNode
}) {
  const t = tones[tone]
  return (
    <aside className={cn('mt-8 flex gap-4 rounded-2xl border p-5 md:p-6', t.cls)}>
      <Icon name={t.icon} className={cn('mt-1 h-5 w-5 shrink-0', t.iconCls)} />
      <div className="text-text-1 min-w-0 text-sm leading-relaxed [&>p]:mt-3 [&>p]:text-sm [&>p:first-child]:mt-0">
        {title && <p className="text-text-0 font-semibold">{title}</p>}
        {children}
      </div>
    </aside>
  )
}
