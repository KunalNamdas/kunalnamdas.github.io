import Link from '@/components/ui/SiteLink'
import { JsonLd } from './JsonLd'
import { breadcrumbSchema, type Crumb } from '@/lib/schema'
import { cn } from '@/lib/utils'

/** Visible breadcrumbs + BreadcrumbList schema. Home is prepended automatically. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const all: Crumb[] = [{ name: 'Home', path: '/' }, ...items]
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn('text-xs', className)}>
        <ol className="text-text-2 flex flex-wrap items-center gap-1.5 font-mono">
          {all.map((c, i) => {
            const last = i === all.length - 1
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-text-1">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className="transition-colors hover:text-red-400">
                      {c.name}
                    </Link>
                    <span aria-hidden className="text-line-strong">
                      /
                    </span>
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  )
}
