'use client'

import { usePathname } from 'next/navigation'
import Link from '@/components/ui/SiteLink'
import { site, telLink } from '@/config/site'
import { whatsappHrefFor } from '@/lib/whatsapp'
import { Icon } from '@/components/ui/Icon'

/**
 * Sticky bottom bar on mobile: Call · WhatsApp · Get a Quote (spec 7.1 / 12).
 * Call falls back to email until a real phone number exists in site.ts;
 * WhatsApp renders only with a real number. The message matches the page.
 */
export function MobileBottomBar() {
  const pathname = usePathname()
  const tel = telLink()
  const wa = whatsappHrefFor(pathname)
  const onContact = pathname === '/contact'
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg-0/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
      <div className="flex h-14 items-stretch">
        {tel ? (
          <a href={tel} data-event="phone_click" className="flex flex-1 items-center justify-center gap-2 text-sm font-medium text-text-0">
            <Icon name="phone" className="h-4 w-4 text-red-400" /> Call
          </a>
        ) : (
          <a href={`mailto:${site.email.sales}`} data-event="email_click" className="flex flex-1 items-center justify-center gap-2 text-sm font-medium text-text-0">
            <Icon name="mail" className="h-4 w-4 text-red-400" /> Email
          </a>
        )}
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            data-event="whatsapp_click"
            className="flex flex-1 items-center justify-center gap-2 border-l border-line text-sm font-medium text-text-0"
          >
            <Icon name="whatsapp" className="h-4 w-4 text-red-400" /> WhatsApp
          </a>
        )}
        <Link
          href={onContact ? '#quote' : '/contact'}
          data-event="cta_click"
          className="m-2 flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-red-500 text-sm font-semibold text-white"
        >
          Get a Quote <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
