import Link from '@/components/ui/SiteLink'
import { has, site } from '@/config/site'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

export type Milestone = {
  when: string
  kind: 'education' | 'open-source' | 'role' | 'certification'
  title: string
  body: string
  links?: { label: string; href: string }[]
}

const kindStyle: Record<Milestone['kind'], { label: string; cls: string; icon: IconName }> = {
  education: { label: 'Education', cls: 'border-line-strong text-text-1', icon: 'book' },
  'open-source': { label: 'Open source', cls: 'border-red-500/50 text-red-400', icon: 'github' },
  certification: { label: 'Certification', cls: 'border-red-500/50 text-red-400', icon: 'shield' },
  role: { label: 'Role', cls: 'border-emerald-500/50 text-emerald-400', icon: 'shield' },
}

/** Vertical journey with a glowing spine; newest first. */
export function JourneyTimeline({ items }: { items: Milestone[] }) {
  return (
    <ol className="relative mt-12 space-y-6 pl-10 sm:pl-14">
      <span
        aria-hidden
        className="to-line absolute top-2 bottom-2 left-[0.95rem] w-px bg-gradient-to-b from-red-500 via-red-500/40 sm:left-[1.45rem]"
      />
      {items.map((x, i) => {
        const k = kindStyle[x.kind]
        return (
          <li key={x.when + x.title} className="relative">
            <span
              aria-hidden
              className={cn(
                'bg-bg-0 absolute top-5 -left-10 grid h-8 w-8 place-items-center rounded-full border sm:-left-14 sm:h-12 sm:w-12',
                i === 0 ? 'border-red-500 shadow-[0_0_24px_-4px_var(--red-glow)]' : 'border-line-strong',
              )}
            >
              <Icon
                name={k.icon}
                className={cn('h-3.5 w-3.5 sm:h-5 sm:w-5', i === 0 ? 'text-red-400' : 'text-text-2')}
              />
            </span>
            <Reveal delay={Math.min(i * 0.05, 0.3)}>
              <article className="border-line bg-bg-1 rounded-2xl border p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[0.68rem]">
                  <span className="text-red-400">{x.when}</span>
                  <span className={cn('rounded border px-1.5 py-0.5 tracking-wider uppercase', k.cls)}>
                    {k.label}
                  </span>
                </div>
                <h3 className="text-text-0 mt-2 text-lg font-semibold">{x.title}</h3>
                <p className="text-text-1 mt-2 text-sm leading-relaxed">{x.body}</p>
                {x.links && x.links.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                    {x.links.map((l) => (
                      <li key={l.href}>
                        {l.href.startsWith('http') ? (
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-red-400 hover:underline"
                          >
                            {l.label} <Icon name="external" className="h-3 w-3" />
                          </a>
                        ) : (
                          <Link href={l.href} className="text-red-400 hover:underline">
                            {l.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}

export type SkillArea = { title: string; icon: IconName; lead?: boolean; skills: string[] }

/** Skill areas as cards of chips; the lead area spans wider. */
export function SkillMatrix({ areas }: { areas: SkillArea[] }) {
  return (
    <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {areas.map((a) => (
        <StaggerItem key={a.title} className={cn('h-full', a.lead && 'md:col-span-2 lg:col-span-2')}>
          <article
            className={cn(
              'bg-bg-1 h-full rounded-2xl border p-6',
              a.lead ? 'border-red-500/40' : 'border-line',
            )}
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="border-line bg-bg-0 grid h-10 w-10 place-items-center rounded-xl border text-red-400"
              >
                <Icon name={a.icon} className="h-5 w-5" />
              </span>
              <h3 className="text-text-0 text-lg font-semibold">{a.title}</h3>
              {a.lead && (
                <span className="ml-auto rounded border border-red-500/40 px-1.5 py-0.5 font-mono text-[0.62rem] text-red-400 uppercase">
                  Primary
                </span>
              )}
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {a.skills.map((s) => (
                <li key={s} className="border-line bg-bg-0 text-text-1 rounded-md border px-2.5 py-1 text-xs">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  )
}

/** Confirmed professional roles from site.experience (renders nothing while empty). */
export function RoleList() {
  if (!has(site.experience)) return null
  return (
    <ol className="mt-12 space-y-4">
      {site.experience.map((x) => (
        <li key={x.role + x.company} className="border-line bg-bg-1 rounded-2xl border p-6">
          <p className="font-mono text-xs text-red-400">
            {x.start} – {x.end}
            {x.location ? ` · ${x.location}` : ''}
          </p>
          <p className="text-text-0 mt-2 text-lg font-semibold">
            {x.role} <span className="text-text-2">· {x.company}</span>
          </p>
          <p className="text-text-1 mt-2 text-sm leading-relaxed">{x.summary}</p>
          {x.highlights.length > 0 && (
            <ul className="text-text-1 mt-3 space-y-1.5 text-sm">
              {x.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  {h}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}

/** Certifications with verify links (renders nothing while empty). */
export function AchievementList() {
  if (!has(site.achievements)) return null
  return (
    <ul className="mt-6 grid gap-3 md:grid-cols-2">
      {site.achievements.map((a) => (
        <li key={a.title} className="border-line bg-bg-0 rounded-xl border p-5">
          <p className="font-mono text-[0.65rem] tracking-[0.2em] text-red-400 uppercase">Recognition</p>
          <p className="text-text-0 mt-2 font-semibold">{a.title}</p>
          <p className="text-text-2 mt-1 text-sm">{a.issuer}</p>
          <p className="text-text-1 mt-3 text-sm leading-relaxed">{a.detail}</p>
          {a.url && (
            <a
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs text-red-400 hover:underline"
            >
              Proof <Icon name="external" className="h-3 w-3" />
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

export function CertificationList() {
  if (!has(site.certifications)) return null
  return (
    <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {site.certifications.map((c) => (
        <li key={c.name + (c.credentialId ?? '')} className="border-line bg-bg-0 rounded-xl border p-5">
          <p className="text-text-0 font-semibold">{c.name}</p>
          <p className="text-text-2 mt-1 text-sm">
            {c.issuer}
            {c.year ? ` · ${c.year}` : ''}
          </p>
          {c.verifyUrl && (
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs text-red-400 hover:underline"
            >
              Verify <Icon name="external" className="h-3 w-3" />
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}
