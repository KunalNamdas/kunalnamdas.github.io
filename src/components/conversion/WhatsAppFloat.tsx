'use client'

import { usePathname } from 'next/navigation'
import { whatsappHrefFor } from '@/lib/whatsapp'
import { Icon } from '@/components/ui/Icon'

/**
 * Floating WhatsApp button (desktop; mobile uses the bottom bar). Renders
 * only when a real WhatsApp number is set in site.ts.
 */
export function WhatsAppFloat() {
  const pathname = usePathname()
  const href = whatsappHrefFor(pathname)
  if (!href || pathname === '/thank-you') return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-event="whatsapp_click"
      aria-label="Chat with Zenforce on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 hidden h-14 items-center gap-0 overflow-hidden rounded-full border border-line-strong bg-bg-1/90 pr-4 pl-4 text-sm font-semibold text-text-0 shadow-[0_20px_60px_-15px_rgb(225_6_0/0.5)] backdrop-blur-xl transition-[gap,border-color] duration-300 hover:gap-2.5 hover:border-red-400/60 lg:flex"
    >
      <Icon name="whatsapp" className="h-6 w-6 shrink-0 text-[#25D366]" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-300 group-hover:max-w-40 group-focus-visible:max-w-40">Chat on WhatsApp</span>
    </a>
  )
}
