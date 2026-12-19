import { site, has } from '@/config/site'
import { SectionHeading } from '@/components/ui/Section'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Icon, type IconName } from '@/components/ui/Icon'
import { MediaThumbs } from '@/components/ui/MediaThumbs'
import type { MediaImage } from '@/config/site'

const kindMeta: Record<
  'press' | 'recognition' | 'training' | 'certification',
  { label: string; icon: IconName }
> = {
  press: { label: 'Published', icon: 'doc' },
  recognition: { label: 'Recognition', icon: 'flag' },
  training: { label: 'Training', icon: 'users' },
  certification: { label: 'Certification', icon: 'shield' },
}

type Card = {
  kind: keyof typeof kindMeta
  title: string
  issuer: string
  detail: string
  date?: string
  url?: string
  urlLabel?: string
  images?: MediaImage[]
}

/** Press, recognition, training and certifications in one "proof" grid (home, about). */
export function Recognition({ id = 'recognition' }: { id?: string }) {
  const cards: Card[] = [
    ...site.achievements.filter((a) => a.kind === 'press'),
    ...site.achievements.filter((a) => a.kind === 'recognition'),
    ...site.certifications.map((c) => ({
      kind: 'certification' as const,
      title: c.name,
      issuer: c.issuer,
      detail: 'Exam passed. The issuer’s page confirms it.',
      date: c.year ? String(c.year) : undefined,
      url: c.verifyUrl,
      urlLabel: 'Verify on the issuer’s site',
    })),
    ...site.achievements.filter((a) => a.kind === 'training'),
  ]
  if (!has(cards)) return null
  const youtube = site.socials.youtube

  return (
    <section aria-labelledby={`${id}-title`} className="border-line bg-bg-1 relative border-t py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Recognition"
          title={<span id={`${id}-title`}>Published, recognised, verified</span>}
          description="Writing in an industry magazine, a vulnerability report NASA thanked me for, a red team certification you can check, and training I deliver."
        />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
          {cards.map((c) => {
            const k = kindMeta[c.kind]
            return (
              <StaggerItem key={c.title} className="h-full">
                <SpotlightCard className="border-line bg-bg-0 h-full rounded-2xl border">
                  <article className="flex h-full flex-col p-6 md:p-7">
                    {c.images && <MediaThumbs images={c.images} className="mb-6" />}
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.2em] text-red-400 uppercase">
                        <Icon name={k.icon} className="h-4 w-4" />
                        {k.label}
                      </span>
                      {c.date && <span className="text-text-2 font-mono text-xs">{c.date}</span>}
                    </div>
                    <h3 className="text-text-0 mt-4 text-xl font-semibold">{c.title}</h3>
                    <p className="text-text-2 mt-1 text-sm">{c.issuer}</p>
                    <p className="text-text-1 mt-4 flex-1 text-sm leading-relaxed">{c.detail}</p>
                    {c.url && (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 text-sm text-red-400 hover:underline"
                      >
                        {c.urlLabel ?? 'View'} <Icon name="external" className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </article>
                </SpotlightCard>
              </StaggerItem>
            )
          })}
        </Stagger>
        {youtube && (
          <a
            href={youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group border-line bg-bg-0 mt-4 flex flex-col justify-between gap-3 rounded-2xl border p-6 transition-colors hover:border-red-500/50 sm:flex-row sm:items-center"
          >
            <span className="flex items-center gap-4">
              <Icon name="youtube" className="h-8 w-8 text-red-500" />
              <span>
                <span className="text-text-0 block font-semibold">Computer Comrades on YouTube</span>
                <span className="text-text-2 block text-sm">
                  My channel: hacking, security and coding videos.
                </span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-red-400 group-hover:underline">
              Watch on YouTube <Icon name="external" className="h-3.5 w-3.5" />
            </span>
          </a>
        )}
      </div>
    </section>
  )
}
