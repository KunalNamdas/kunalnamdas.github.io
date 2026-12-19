import { site, has } from '@/config/site'
import { SectionHeading } from '@/components/ui/Section'
import { DevPlaceholder } from '@/components/ui/DevPlaceholder'

/**
 * Sections 8.14 + 8.15: certifications and testimonials.
 * Render ONLY with real data from site.ts (honesty rule 1). In development a
 * placeholder marks the slot; in production nothing renders.
 */
export function TrustProof() {
  const certs = [...site.certifications]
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
        <SectionHeading
          align="center"
          eyebrow="Credentials"
          title={<span id="trust-title">Proof, not promises</span>}
        />
        {hasCerts && (
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {certs.map((c) => (
              <li
                key={c.name + (c.credentialId ?? '')}
                className="border-line bg-bg-2 rounded-xl border px-4 py-3 text-center"
              >
                <p className="font-display text-text-0 font-semibold">{c.name}</p>
                <p className="text-text-2 text-xs">{c.issuer}</p>
                {c.verifyUrl && (
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-red-400 hover:underline"
                  >
                    Verify
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
        {hasTestimonials && (
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {site.testimonials.map((t) => (
              <figure key={t.name} className="border-line bg-bg-2 rounded-2xl border p-6">
                <blockquote className="text-text-0 text-lg leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="text-text-1 mt-4 text-sm">
                  <span className="text-text-0 font-semibold">{t.name}</span>, {t.title}, {t.company}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
