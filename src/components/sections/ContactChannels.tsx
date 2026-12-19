import { mailtoLink, site, whatsappLink } from '@/config/site'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

type Channel = {
  icon: IconName
  label: string
  value: string
  href: string
  note: string
  primary?: boolean
  external?: boolean
}

/** Static contact options (no server needed: works on GitHub Pages). */
export function contactChannels(): Channel[] {
  const list: Channel[] = [
    {
      icon: 'mail',
      label: 'Email',
      value: site.email.general,
      href: mailtoLink('Security engagement enquiry'),
      note: `Reply within ${site.promises.replyWithinBusinessHours} hours`,
      primary: true,
    },
  ]
  if (site.socials.linkedin)
    list.push({
      icon: 'linkedin',
      label: 'LinkedIn',
      value: 'in/kunalnamdas',
      href: site.socials.linkedin,
      note: 'Message or connect',
      external: true,
    })
  if (site.bookingUrl)
    list.push({
      icon: 'bolt',
      label: 'Book a call',
      value: '30-minute scoping call',
      href: site.bookingUrl,
      note: 'Pick a slot in your time zone',
      external: true,
    })
  const wa = whatsappLink('Hi Kunal, I found you through your website.')
  if (wa)
    list.push({
      icon: 'whatsapp',
      label: 'WhatsApp',
      value: 'Chat',
      href: wa,
      note: 'Quick questions',
      external: true,
    })
  if (site.socials.github)
    list.push({
      icon: 'github',
      label: 'GitHub',
      value: site.handles.github,
      href: site.socials.github,
      note: 'Open-source tools & research',
      external: true,
    })
  return list
}

export function ContactChannels({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <ul className={cn('grid gap-3', !compact && 'sm:grid-cols-2', className)}>
      {contactChannels().map((c) => (
        <li key={c.label}>
          <a
            href={c.href}
            {...(c.external && { target: '_blank', rel: 'noopener noreferrer me' })}
            className={cn(
              'group bg-bg-1/80 flex h-full items-center gap-4 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-400/60 hover:shadow-[0_18px_50px_-24px_rgb(225_6_0/0.7)]',
              c.primary ? 'border-red-500/50' : 'border-line',
            )}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-red-500/40 bg-red-500/10 text-red-400 transition-colors group-hover:bg-red-500 group-hover:text-white">
              <Icon name={c.icon} className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="text-text-2 block font-mono text-[0.68rem] tracking-[0.18em] uppercase">
                {c.label}
              </span>
              <span className="text-text-0 block truncate font-medium">{c.value}</span>
              <span className="text-text-2 block text-xs">{c.note}</span>
            </span>
            <Icon
              name="external"
              className="text-text-2 ml-auto h-4 w-4 shrink-0 transition-colors group-hover:text-red-400"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}
