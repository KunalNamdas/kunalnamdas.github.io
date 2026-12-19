import Image from 'next/image'
import Link from '@/components/ui/SiteLink'
import { Icon } from '@/components/ui/Icon'
import type { Author } from '@/data/blog'

/** E-E-A-T author block. Certifications and LinkedIn render only when real data is configured. */
export function AuthorBox({ author, label = 'Written by' }: { author: Author; label?: string }) {
  return (
    <div className="border-line bg-bg-1 flex flex-col gap-5 rounded-2xl border p-6 sm:flex-row md:p-7">
      {author.photo ? (
        <Image
          src={author.photo}
          alt={author.name}
          width={72}
          height={72}
          className="h-[72px] w-[72px] shrink-0 rounded-full object-cover"
        />
      ) : (
        <span
          className="border-line bg-bg-0 grid h-[72px] w-[72px] shrink-0 place-items-center rounded-full border text-red-400"
          aria-hidden
        >
          <Icon name={author.kind === 'person' ? 'users' : 'shield'} className="h-7 w-7" />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-text-2 font-mono text-[0.65rem] tracking-[0.18em] uppercase">{label}</p>
        <p className="text-text-0 mt-1.5 text-lg font-semibold">
          <Link href={`/blog/authors/${author.slug}`} className="hover:text-red-400">
            {author.name}
          </Link>
        </p>
        <p className="text-text-2 text-sm">{author.role}</p>
        <p className="text-text-1 mt-3 text-sm leading-relaxed">{author.bio}</p>
        {(author.certifications.length > 0 || author.linkedin) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {author.certifications.map((c) => (
              <span
                key={c}
                className="border-line text-text-1 rounded-full border px-2.5 py-1 font-mono text-[0.65rem]"
              >
                {c}
              </span>
            ))}
            {author.linkedin && (
              <a
                href={author.linkedin}
                target="_blank"
                rel="noopener noreferrer me"
                className="text-text-1 hover:text-text-0 inline-flex items-center gap-1.5 text-sm"
              >
                <Icon name="linkedin" className="h-4 w-4" /> LinkedIn
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
