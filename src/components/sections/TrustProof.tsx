import { site, has } from '@/config/site'
import { SectionHeading } from '@/components/ui/Section'
import { DevPlaceholder } from '@/components/ui/DevPlaceholder'

/**
 * Sections 8.14 + 8.15: certifications and testimonials.
 * Render ONLY with real data from site.ts (honesty rule 1). In development a
 * placeholder marks the slot; in production nothing renders.
 */
export function TrustProof() {
  const certs = [...site.certifications.company, ...site.certifications.team]
  const hasCerts = has(certs)
  const hasTestimonials = has(site.testimonials)

  if (!hasCerts && !hasTestimonials) {
    return (
      <div className="container-site space-y-3 py-6">
        <DevPlaceholder label="CERTIFICATIONS row: add real items to site.certifications" />
        <DevPlaceholder label="TESTIMONIALS: add approved quotes to site.testimonials" />
      </div>
    )
  }

  return (
    <section aria-labelledby="trust-title" className="relative py-20 md:py-24">
      <div className="container-site">
        <SectionHeading align="center" eyebrow="Credentials" title={<span id="trust-title">Proof, not promises</span>} />
        {hasCerts && (
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {certs.map((c) => (
              <li key={c.name + (c.credentialId ?? '')} className="rounded-xl border border-line bg-bg-2 px-4 py-3 text-center">
                <p className="font-display font-semibold text-text-0">{c.name}</p>
                <p className="text-xs text-text-2">{c.issuer}</p>
                {c.verifyUrl && (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-red-400 hover:underline">Verify</a>
                )}
              </li>
            ))}
          </ul>
        )}
        {hasTestimonials && (
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {site.testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl border border-line bg-bg-2 p-6">
                <blockquote className="text-lg leading-relaxed text-text-0">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-text-1">
                  <span className="font-semibold text-text-0">{t.name}</span>, {t.title}, {t.company}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
