import { footerNav, mainNav } from '@/config/nav'
import { whatsappLink } from '@/config/site'

/** Page path → human label, from the navigation (client-safe, no page content). */
const labels = new Map<string, string>()
for (const m of mainNav) for (const g of m.groups) for (const l of g.links) labels.set(l.href, l.label)
for (const g of footerNav) for (const l of g.links) if (!labels.has(l.href)) labels.set(l.href, l.label)

const generic = 'Hi Zenforce, I’d like to discuss a security assessment.'

/** Prefilled WhatsApp message for the page the visitor is on (spec 12). */
export function whatsappMessageFor(pathname: string): string {
  if (pathname.startsWith('/blog/') || pathname.startsWith('/resources/') || pathname.startsWith('/case-studies/')) {
    return 'Hi Zenforce, I was reading your website and have a question about security testing.'
  }
  if (pathname === '/pricing') return 'Hi Zenforce, I’d like a fixed quote for a security assessment.'
  const label = labels.get(pathname)
  if (!label || pathname === '/' || pathname.startsWith('/company') || pathname === '/contact') return generic
  if (pathname.startsWith('/locations') || pathname === '/in') return `Hi Zenforce, I’m looking for security testing (${label}). Can we talk?`
  return `Hi Zenforce, I’m interested in ${label.replace(/^[A-Z](?![A-Z])/, (c) => c.toLowerCase())}. Can we talk?`
}

export function whatsappHrefFor(pathname: string): string | null {
  return whatsappLink(whatsappMessageFor(pathname))
}
