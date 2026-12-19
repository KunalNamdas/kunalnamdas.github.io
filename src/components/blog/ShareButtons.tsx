'use client'

import { useState } from 'react'
import { Icon, type IconName } from '@/components/ui/Icon'

/** Share links (no third-party scripts) plus copy-to-clipboard. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  const links: { label: string; href: string; icon: IconName }[] = [
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: 'linkedin' },
    { label: 'X', href: `https://x.com/intent/post?url=${u}&text=${t}`, icon: 'x' },
    { label: 'WhatsApp', href: `https://wa.me/?text=${t}%20${u}`, icon: 'whatsapp' },
    { label: 'Email', href: `mailto:?subject=${t}&body=${u}`, icon: 'mail' },
  ]
  const cls =
    'grid h-10 w-10 place-items-center rounded-full border border-line text-text-1 transition-colors hover:border-red-500/60 hover:text-text-0'
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-text-2 mr-2 font-mono text-[0.65rem] tracking-[0.18em] uppercase">Share</span>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          aria-label={`Share on ${l.label}`}
          data-event="share"
          data-share={l.label}
        >
          <Icon name={l.icon} className="h-4 w-4" />
        </a>
      ))}
      <button
        type="button"
        className={`${cls} w-auto px-4 text-xs font-medium`}
        data-event="share"
        data-share="copy"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          } catch {
            /* clipboard blocked: the URL is still in the address bar */
          }
        }}
      >
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
    </div>
  )
}
