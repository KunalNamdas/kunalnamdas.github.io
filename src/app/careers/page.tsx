import type { Metadata } from 'next'
import { inbox, site, type JobOpening } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'
import { Band, CardGrid, H2, PageHero, ProseSection } from '@/components/landing/blocks'
import { FlowVisual } from '@/components/company/visuals'
import { FaqSection } from '@/components/sections/FaqSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

export const metadata: Metadata = pageMetadata({
  title: 'Cybersecurity Jobs in Pune: Pentesters & GRC | Zenforce',
  description: 'Cybersecurity jobs in Pune at Zenforce: penetration testing, AI security and compliance roles. See open positions, what we look for and how we hire.',
  path: '/careers',
  ogImage: '/og/careers',
})

const openings = site.careers.openings
const typeLabel: Record<JobOpening['employmentType'], string> = { FULL_TIME: 'Full-time', PART_TIME: 'Part-time', CONTRACTOR: 'Contract', INTERN: 'Internship' }

function jobSchema(j: JobOpening) {
  const a = site.address
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: j.title,
    description: `<p>${j.summary}</p><h3>Responsibilities</h3><ul>${j.responsibilities.map((r) => `<li>${r}</li>`).join('')}</ul><h3>Requirements</h3><ul>${j.requirements.map((r) => `<li>${r}</li>`).join('')}</ul>`,
    datePosted: j.posted,
    ...(j.validThrough && { validThrough: j.validThrough }),
    employmentType: j.employmentType,
    hiringOrganization: { '@type': 'Organization', name: site.legalName ?? site.name, sameAs: absoluteUrl('/'), logo: absoluteUrl('/brand/logo-mark.svg') },
    jobLocation: {
      '@type': 'Place',
      address: a
        ? { '@type': 'PostalAddress', streetAddress: a.streetAddress, addressLocality: a.addressLocality, addressRegion: a.addressRegion, postalCode: a.postalCode, addressCountry: a.addressCountry }
        : { '@type': 'PostalAddress', addressLocality: 'Pune', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    },
    url: absoluteUrl(`/careers#${j.slug}`),
  }
}

const lookFor = [
  { title: 'Curiosity about how things break', body: 'You read write-ups for fun, play CTFs or hunt bugs, and you want to know why an attack works, not just that a tool flagged it.' },
  { title: 'Clear writing', body: 'A finding nobody understands never gets fixed. You can explain a vulnerability to a developer and its impact to a CFO.' },
  { title: 'Judgement and ethics', body: 'You stay inside scope, stop when something looks fragile, and treat client data as if it were your own.' },
  { title: 'Depth in at least one area', body: 'Web and API, mobile, cloud, networks and Active Directory, AI and LLM systems, or compliance and GRC.' },
]

const faqs = [
  { question: 'Do you hire freshers for cybersecurity jobs in Pune?', answer: 'When we have entry-level openings we list them here. Strong CTF results, published write-ups, bug bounty reports or home-lab projects matter more to us than years of experience.' },
  { question: 'Do I need certifications like OSCP or CEH?', answer: 'They help, but they are not required. We care more about what you can demonstrate in a practical exercise and how clearly you can explain it.' },
  { question: 'Is remote work possible?', answer: 'It depends on the role. Each opening lists its location. Some engagements, such as internal network tests in Pune, need on-site work.' },
]

export default function Page() {
  return (
    <>
      {openings.length > 0 && <JsonLd data={openings.map(jobSchema)} />}
      <PageHero
        crumbs={[{ name: 'Careers', path: '/careers' }]}
        eyebrow="Careers"
        title="Cybersecurity jobs in Pune for people who like to break things properly"
        highlight="Cybersecurity jobs in Pune"
        intro="Looking for cybersecurity jobs in Pune where the work is hands-on? At Zenforce you test real applications, APIs, cloud accounts and AI systems, write reports engineers actually use, and see your findings fixed. We hire for skill and judgement, and we list every open role on this page."
        facts={[
          { label: 'Open roles', value: openings.length ? String(openings.length) : 'None listed' },
          { label: 'Based in', value: 'Pune, India' },
          { label: 'Work', value: 'Hands-on testing' },
          { label: 'Apply', value: 'By email' },
        ]}
        primary={{ href: openings.length ? '#openings' : `mailto:${inbox.careers}?subject=Introduction`, label: openings.length ? 'See open roles' : 'Introduce yourself' }}
        secondary={{ href: '/company/methodology', label: 'How we work' }}
        visual={
          <FlowVisual
            label="careers · hiring process"
            aria="Cybersecurity jobs in Pune: Zenforce hiring process from application to offer"
            steps={[
              { title: 'Application', note: 'CV plus anything you have built or broken' },
              { title: 'Intro call', note: '30 minutes: your interests and the role' },
              { title: 'Practical exercise', note: 'A realistic lab, time-boxed' },
              { title: 'Report review', note: 'Walk us through your findings' },
              { title: 'Team conversation', note: 'Meet the people you will test with' },
              { title: 'Offer', note: 'In writing, with a clear start plan' },
            ]}
            active={2}
          />
        }
      />

      <Band id="openings" alt>
        <H2 id="openings" eyebrow="Open roles" description={openings.length ? 'Click a role for the details. Apply by email with the role title in the subject.' : undefined}>
          Current cybersecurity jobs in Pune
        </H2>
        {openings.length ? (
          <ul className="mt-10 grid gap-4">
            {openings.map((j) => (
              <li key={j.slug} id={j.slug} className="scroll-mt-32">
                <details className="group rounded-2xl border border-line bg-bg-0 p-6 open:border-red-500/40">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4">
                    <span>
                      <span className="block font-display text-xl font-semibold text-text-0">{j.title}</span>
                      <span className="mt-1 block text-sm text-text-2">
                        {j.location} · {typeLabel[j.employmentType]}
                      </span>
                    </span>
                    <Icon name="chevron" className="h-5 w-5 text-text-2 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="mt-5 grid gap-6 border-t border-line pt-5 text-sm text-text-1 md:grid-cols-2">
                    <p className="md:col-span-2">{j.summary}</p>
                    <div>
                      <h3 className="font-semibold text-text-0">What you will do</h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5">{j.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-0">What you bring</h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5">{j.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
                    </div>
                    <Button href={`mailto:${inbox.careers}?subject=${encodeURIComponent(`Application: ${j.title}`)}`} className="w-fit md:col-span-2" arrow>
                      Apply by email
                    </Button>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 rounded-2xl border border-line bg-bg-0 p-6 md:p-8">
            <p className="font-display text-xl font-semibold text-text-0">No open roles listed right now</p>
            <p className="mt-2 max-w-2xl text-text-1">
              We still like hearing from strong testers and compliance specialists. Send a short note with your CV and links to write-ups, CTF profiles or projects, and we will
              keep you in mind when a role opens.
            </p>
            <Button href={`mailto:${inbox.careers}?subject=Introduction`} variant="ghost" className="mt-6" arrow>
              Email {inbox.careers}
            </Button>
          </div>
        )}
      </Band>

      <CardGrid id="look-for" eyebrow="What we look for" title="What we value more than a list of certificates" items={lookFor} cols={2} />

      <ProseSection
        id="work"
        eyebrow="The work"
        title="What the work looks like day to day"
        body={[
          'Most weeks combine testing and writing. You might spend three days inside a fintech API looking for broken object-level authorisation, then a day turning what you found into a report with proof, impact and fixes, then an hour on a call with the developers who will make the changes.',
          'Engagements are scoped with enough time to test properly, reports are peer-reviewed before they go out, and retests mean you see whether your advice worked. If you want to go deeper into AI security, cloud or compliance, the work is there.',
        ]}
        alt
      />

      <FaqSection faqs={faqs} title="Careers FAQs" />
    </>
  )
}
