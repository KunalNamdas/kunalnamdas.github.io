import Link from '@/components/ui/SiteLink'
import { blogCategories } from '@/data/blog'
import { cn } from '@/lib/utils'

/** Category chips: real links (crawlable), current one marked. */
export function CategoryNav({ current }: { current?: string }) {
  const items = [
    { href: '/blog', name: 'All posts', slug: undefined as string | undefined },
    ...blogCategories.map((c) => ({
      href: `/blog/category/${c.slug}`,
      name: c.name,
      slug: c.slug as string | undefined,
    })),
  ]
  return (
    <nav aria-label="Blog categories">
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => {
          const on = i.slug === current
          return (
            <li key={i.href}>
              <Link
                href={i.href}
                aria-current={on ? 'page' : undefined}
                className={cn(
                  'block rounded-full border px-4 py-2 text-sm transition-colors',
                  on
                    ? 'text-text-0 border-red-500 bg-red-500/10'
                    : 'border-line text-text-1 hover:border-line-strong hover:text-text-0',
                )}
              >
                {i.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
