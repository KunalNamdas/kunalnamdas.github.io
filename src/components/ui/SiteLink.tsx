import Link from 'next/link'
import type { ComponentProps } from 'react'
import { isBuilt } from '@/config/routes'

/**
 * Drop-in for next/link. Internal links to pages that are not built yet keep
 * working as plain links but are never prefetched (no console 404s while the
 * site is built phase by phase).
 */
export default function SiteLink({ href, prefetch, ...props }: ComponentProps<typeof Link>) {
  const path = typeof href === 'string' ? href : (href.pathname ?? '/')
  return <Link href={href} prefetch={prefetch ?? (isBuilt(path) ? undefined : false)} {...props} />
}
