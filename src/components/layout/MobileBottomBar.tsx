'use client'

import { usePathname } from 'next/navigation'
import Link from '@/components/ui/SiteLink'
import { mailtoLink, site } from '@/config/site'
import { Icon } from '@/components/ui/Icon'

/** Sticky bottom bar on mobile: Email · LinkedIn · Let's Talk. */
export function MobileBottomBar() {
  const pathname = usePathname()
  if (pathname === '/contact') return null
  return (
    <div className="border-line bg-bg-0/[0.97] fixed inset-x-0 bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="flex h-14 items-stretch">
        <a
          href={mailtoLink('Security engagement enquiry')}
          className="text-text-0 flex flex-1 items-center justify-center gap-2 text-sm font-medium"
        >
          <Icon name="mail" className="h-4 w-4 text-red-400" /> Email
        </a>
        {site.socials.linkedin && (
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer me"
            className="border-line text-text-0 flex flex-1 items-center justify-center gap-2 border-l text-sm font-medium"
          >
            <Icon name="linkedin" className="h-4 w-4 text-red-400" /> LinkedIn
          </a>
        )}
        <Link
          href="/contact"
          className="m-2 flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-red-500 text-sm font-semibold text-white"
        >
          Let&rsquo;s Talk <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
