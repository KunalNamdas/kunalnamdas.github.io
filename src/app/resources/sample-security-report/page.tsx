import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'
import { report, findings, countBy, sevLabel, type Finding, type Sev } from '@/data/sample-report'
import { PageHero } from '@/components/landing/blocks'
import { Logo } from '@/components/brand/Logo'
import { SeverityBadge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
import { Eyebrow } from '@/components/ui/Section'
import { SeverityChart } from '@/components/case-study/SeverityChart'
import { HeatMap } from '@/components/report/HeatMap'
import { PocMockup } from '@/components/report/Mockups'
import { SeverityFilter } from '@/components/report/SeverityFilter'
import { GatedDownload } from '@/components/forms/GatedDownload'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { ORG_ID } from '@/lib/schema'
import { absoluteUrl, cn } from '@/lib/utils'

const path = '/resources/sample-security-report'

export const metadata: Metadata = pageMetadata({
  title: 'Sample VAPT Report (PDF) | Pentest Report Example | Zenforce',
  description: 'Read a full sample VAPT report for a fictional fintech: executive summary, CVSS v4.0 findings with PoC, fixes, roadmap and retest letter. Download the PDF free.',
  path,
  ogImage: '/og/resources/sample-security-report',
})

const toc: [string, string][] = [
  ['cover', 'Cover'],
  ['control', 'Document control'],
  ['summary', 'Executive summary'],
  ['scope', 'Scope & rules of engagement'],
  ['method', 'Methodology'],
  ['rating', 'Risk rating'],
  ['findings', 'Findings'],
  ['roadmap', 'Remediation roadmap'],
  ['retest', 'Retest letter'],
  ['download', 'Download PDF'],
]

const faqs = [
  { question: 'Is Northwind Pay a real company?', answer: 'No. Northwind Pay is fictional and every host uses the reserved .example domain. The findings are representative of what a web and API test of a payments platform typically uncovers, written in exactly the format our real reports use.' },
  { question: 'What does a real Zenforce VAPT report include?', answer: 'The same sections you see here: document control, an executive summary for leadership, scope and rules of engagement, methodology, a risk rating model, every finding with CVSS v4.0 vector, proof of concept, impact and fix, a remediation roadmap and a retest letter after fixes are verified.' },
  { question: 'Why do some findings have a different risk than their CVSS score?', answer: 'CVSS measures technical severity in a standard way. Our risk rating also weighs business impact: the data involved, financial exposure and regulatory duties. Each finding explains any adjustment so your team and auditors can follow the reasoning.' },
  { question: 'Can auditors and customers accept this format?', answer: 'The structure supports common evidence needs for ISO 27001, SOC 2, PCI DSS, RBI and SEBI reviews: defined scope, methodology, dated findings and verified retest results. Whether a specific report meets a specific requirement is decided by your auditor or regulator.' },
  { question: 'Why do you ask for details before the PDF?', answer: 'So we know who finds it useful and can follow up once if you want a test of your own. The full web version on this page stays open to everyone, no form needed.' },
]

function Section({ id, num, title, children }: { id: string; num: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-32 border-b border-line py-14 first:pt-0 last:border-0">
      <p className="font-mono text-xs text-red-400">{num}</p>
      <h2 id={`${id}-h`} className="mt-2 text-2xl font-bold md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Th({ children }: { children: ReactNode }) {
  return (
    <th scope="col" className="border-b border-line bg-bg-1 px-4 py-3 text-left font-mono text-[0.65rem] tracking-wide text-text-2 uppercase">
      {children}
    </th>
  )
}
function Td({ children, className }: { children: ReactNode; className?: string }) {
  return <td className={cn('border-b border-line px-4 py-3 align-top text-sm text-text-1', className)}>{children}</td>
}
function Table({ caption, children, min = '32rem' }: { caption: string; children: ReactNode; min?: string }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-xl border border-line" tabIndex={0}>
      <table className="w-full text-left" style={{ minWidth: min }}>
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  )
}

function Watermark() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden select-none">
      <span className="-rotate-[28deg] font-display text-[5.5rem] font-bold tracking-[0.2em] text-red-500/[0.09] md:text-[8rem]">SAMPLE</span>
    </span>
  )
}

function Cover({ compact }: { compact?: boolean }) {
  return (
    <div className={cn('relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-bg-1 to-bg-0', compact ? 'p-6 md:p-8' : 'p-8 md:p-12')}>
      <Watermark />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <Logo className="h-6 w-auto" />
          <span className="rounded border border-red-500/50 px-2 py-0.5 font-mono text-[0.62rem] tracking-[0.2em] text-red-400 uppercase">Confidential · Sample</span>
        </div>
        <p className={cn('font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase', compact ? 'mt-10' : 'mt-16')}>{report.title}</p>
        <p className={cn('mt-3 font-display font-bold text-text-0', compact ? 'text-2xl' : 'text-3xl md:text-4xl')}>{report.client}</p>
        <span className="mt-4 block h-1 w-16 rounded-full bg-red-500" />
        <dl className={cn('grid grid-cols-2 gap-4 text-sm', compact ? 'mt-8' : 'mt-12 sm:grid-cols-4')}>
          {[
            ['Report ID', report.reportId],
            ['Testing', report.testWindow],
            ['Issued', report.reportDate],
            ['Retest', report.retestDate],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[0.6rem] tracking-[0.18em] text-text-2 uppercase">{k}</dt>
              <dd className="mt-1 text-text-0">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

function FindingDetail({ f }: { f: Finding }) {
  const adjusted = f.cvss.severity !== f.risk
  return (
    <article id={f.id.toLowerCase()} data-finding-sev={f.risk} aria-labelledby={`${f.id}-t`} className="min-w-0 scroll-mt-32 rounded-2xl border border-line bg-bg-1/60">
      <header className="border-b border-line p-5 md:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm font-semibold text-red-400">{f.id}</span>
          <SeverityBadge severity={f.risk} />
          <span className={cn('rounded-md border px-2 py-0.5 font-mono text-[0.65rem]', f.retest.status === 'Fixed' ? 'border-success/40 text-success' : f.retest.status === 'Open' ? 'border-warning/40 text-warning' : 'border-line-strong text-text-1')}>
            Retest: {f.retest.status}
          </span>
        </div>
        <h3 id={`${f.id}-t`} className="mt-3 text-xl font-semibold text-text-0 md:text-2xl">
          {f.title}
        </h3>
        <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <dt className="font-mono text-[0.6rem] tracking-[0.18em] text-text-2 uppercase">CVSS v4.0 base</dt>
            <dd className="mt-1 text-text-0">
              {f.cvss.score.toFixed(1)} · {sevLabel[f.cvss.severity]}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="font-mono text-[0.6rem] tracking-[0.18em] text-text-2 uppercase">Zenforce risk</dt>
            <dd className="mt-1 text-text-0">
              {sevLabel[f.risk]}
              {adjusted && <span className="text-text-2"> (adjusted)</span>}
            </dd>
          </div>
          <div className="min-w-0 sm:col-span-2">
            <dt className="font-mono text-[0.6rem] tracking-[0.18em] text-text-2 uppercase">Affected asset</dt>
            <dd className="mt-1 font-mono text-xs text-text-0 [overflow-wrap:anywhere]">{f.asset}</dd>
          </div>
          <div className="min-w-0 sm:col-span-2 lg:col-span-4">
            <dt className="font-mono text-[0.6rem] tracking-[0.18em] text-text-2 uppercase">Vector</dt>
            <dd className="mt-1 font-mono text-xs text-text-1 [overflow-wrap:anywhere]">{f.cvss.vector}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-text-2">{f.category}</p>
      </header>
      <div className="grid gap-8 p-5 md:p-7 [&>*]:min-w-0">
        <div>
          <h4 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Description</h4>
          <p className="mt-2 text-sm leading-relaxed text-text-1">{f.description}</p>
          <p className="mt-3 rounded-lg border border-line bg-bg-0 p-3 text-xs leading-relaxed text-text-1">
            <strong className="text-text-0">Risk rationale:</strong> {f.riskRationale}
          </p>
        </div>
        <div>
          <h4 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Proof of concept</h4>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-text-1 marker:font-mono marker:text-red-400">
            {f.poc.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <PocMockup mockup={f.poc.mockup} caption={f.poc.caption} />
        </div>
        <div>
          <h4 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Impact</h4>
          <p className="mt-2 text-sm leading-relaxed text-text-1">{f.impactText}</p>
        </div>
        <div>
          <h4 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Remediation</h4>
          <ul className="mt-3 space-y-2 text-sm text-text-1">
            {f.remediation.map((r) => (
              <li key={r} className="flex gap-2">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                {r}
              </li>
            ))}
          </ul>
          {f.code && (
            <div className="mt-4 overflow-hidden rounded-xl border border-line bg-bg-0">
              <p className="flex justify-between border-b border-line px-4 py-2 font-mono text-[0.65rem] text-text-2">
                <span>{f.code.label}</span>
                <span>{f.code.lang}</span>
              </p>
              <pre className="overflow-x-auto p-4 font-mono text-[0.75rem] leading-relaxed text-text-1" tabIndex={0}>
                <code>{f.code.snippet}</code>
              </pre>
            </div>
          )}
        </div>
        <div className="grid gap-6 border-t border-line pt-6 md:grid-cols-2">
          <div>
            <h4 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">References</h4>
            <ul className="mt-2 space-y-1.5 text-sm">
              {f.references.map((r) => (
                <li key={r.href}>
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="inline-flex gap-1.5 text-text-1 underline-offset-4 hover:text-text-0 hover:underline">
                    <Icon name="external" className="mt-1 h-3 w-3 shrink-0" />
                    {r.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Retest status · {report.retestDate}</h4>
            <p className="mt-2 text-sm text-text-1">
              <strong className={f.retest.status === 'Fixed' ? 'text-success' : f.retest.status === 'Open' ? 'text-warning' : 'text-text-0'}>{f.retest.status}.</strong> {f.retest.note}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Page() {
  const counts = countBy(findings)
  const fixed = findings.filter((f) => f.retest.status === 'Fixed').length
  const sevs: Sev[] = ['critical', 'high', 'medium', 'low']
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Resources', path: '/resources' },
          { name: 'Sample security report', path },
        ]}
        eyebrow="Free resource · fictional company"
        title="Sample VAPT report: see exactly what you get"
        highlight="Sample VAPT report"
        intro="This sample VAPT report shows our full reporting format for a fictional payments company, Northwind Pay. Read it here or download the branded PDF: an executive summary with a risk heat-map, scope, methodology, ten findings with CVSS v4.0 vectors and proof of concept, a remediation roadmap and the retest letter."
        facts={[
          { label: 'Findings', value: String(findings.length) },
          { label: 'Scoring', value: 'CVSS v4.0 + business' },
          { label: 'Fixed at retest', value: `${fixed} of ${findings.length}` },
          { label: 'Company', value: 'Fictional' },
        ]}
        primary={{ href: '#download', label: 'Download the PDF' }}
        secondary={{ href: '#findings', label: 'Jump to findings' }}
        visual={<Cover compact />}
      />

      <div className="border-y border-warning/30 bg-warning/[0.06]">
        <p className="container-site py-3 text-center text-xs text-text-1 md:text-sm">
          <strong className="text-text-0">Sample report — Northwind Pay is fictional.</strong> Findings are illustrative and representative of typical findings; hosts use the reserved .example domain.
        </p>
      </div>

      <div className="container-site grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
        <nav aria-label="Report contents" className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[calc(var(--header-h)+2rem)]">
            <Eyebrow>Contents</Eyebrow>
            <ol className="mt-5 space-y-1 border-l border-line">
              {toc.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-text-2 transition-colors hover:border-red-500 hover:text-text-0">
                    <span className="mr-2 font-mono text-[0.65rem] text-text-2">{String(i + 1).padStart(2, '0')}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0 lg:col-span-9">
          <Section id="cover" num="01" title="Cover">
            <div className="mt-6">
              <Cover />
            </div>
            <p className="mt-4 text-sm text-text-2">Classification: {report.classification}.</p>
          </Section>

          <Section id="control" num="02" title="Document control">
            <Table caption="Version history">
              <thead>
                <tr>
                  <Th>Version</Th>
                  <Th>Date</Th>
                  <Th>Change</Th>
                  <Th>By</Th>
                </tr>
              </thead>
              <tbody>
                {report.versions.map((v) => (
                  <tr key={v.version}>
                    <Td className="font-mono text-text-0">{v.version}</Td>
                    <Td>{v.date}</Td>
                    <Td>{v.change}</Td>
                    <Td>{v.by}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Table caption="Distribution list" min="26rem">
              <thead>
                <tr>
                  <Th>Recipient</Th>
                  <Th>Copy</Th>
                </tr>
              </thead>
              <tbody>
                {report.distribution.map((d) => (
                  <tr key={d.role}>
                    <Td className="text-text-0">{d.role}</Td>
                    <Td>{d.copy}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Section>

          <Section id="summary" num="03" title="Executive summary of the sample VAPT report">
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-red-500/40 bg-red-500/[0.07] p-5">
                <p className="font-mono text-[0.62rem] tracking-[0.2em] text-text-2 uppercase">Overall risk at testing</p>
                <p className="mt-1 font-display text-3xl font-bold text-sev-high">{report.overallBefore}</p>
              </div>
              <div className="rounded-2xl border border-success/40 bg-success/[0.07] p-5">
                <p className="font-mono text-[0.62rem] tracking-[0.2em] text-text-2 uppercase">Overall risk after retest</p>
                <p className="mt-1 font-display text-3xl font-bold text-success">{report.overallAfter}</p>
              </div>
            </div>
            {report.summary.map((p) => (
              <p key={p.slice(0, 20)} className="mt-5 leading-relaxed text-text-1">
                {p}
              </p>
            ))}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-line bg-bg-1 p-6">
                <SeverityChart findings={findings.map((f) => ({ severity: f.risk }))} title="Findings by risk" />
              </div>
              <div className="rounded-2xl border border-line bg-bg-1 p-6">
                <HeatMap findings={findings} />
              </div>
            </div>
            <h3 className="mt-10 text-lg font-semibold">Key recommendations</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-text-1 marker:font-mono marker:text-red-400">
              {report.keyRecommendations.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ol>
          </Section>

          <Section id="scope" num="04" title="Scope and rules of engagement">
            <Table caption="In-scope assets">
              <thead>
                <tr>
                  <Th>In-scope asset</Th>
                  <Th>Type</Th>
                </tr>
              </thead>
              <tbody>
                {report.scope.inScope.map((a) => (
                  <tr key={a.asset}>
                    <Td className="font-mono text-xs text-text-0">{a.asset}</Td>
                    <Td>{a.type}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold">Out of scope</h3>
                <ul className="mt-3 space-y-2 text-sm text-text-1">
                  {report.scope.outOfScope.map((o) => (
                    <li key={o} className="flex gap-2">
                      <Icon name="close" className="mt-0.5 h-4 w-4 shrink-0 text-text-2" />
                      {o}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-lg font-semibold">Roles tested</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {report.scope.roles.map((r) => (
                    <span key={r} className="rounded-md border border-line px-2.5 py-1 text-xs text-text-1">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Rules of engagement</h3>
                <ul className="mt-3 space-y-2 text-sm text-text-1">
                  {report.scope.rules.map((r) => (
                    <li key={r} className="flex gap-2">
                      <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <Section id="method" num="05" title="Methodology">
            <p className="mt-4 leading-relaxed text-text-1">Testing was manual-first and followed recognised public standards. Automated tools supported coverage; every reported finding was verified by hand.</p>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {report.methodology.map((m) => (
                <li key={m.name} className="rounded-2xl border border-line bg-bg-1 p-5">
                  <a href={m.href} target="_blank" rel="noopener noreferrer" className="inline-flex gap-1.5 font-semibold text-text-0 underline-offset-4 hover:text-red-400 hover:underline">
                    {m.name}
                    <Icon name="external" className="mt-1 h-3 w-3 shrink-0" />
                  </a>
                  <p className="mt-2 text-sm text-text-1">{m.use}</p>
                </li>
              ))}
            </ul>
            <ol className="mt-8 grid gap-3 md:grid-cols-5">
              {report.phases.map((ph, i) => (
                <li key={ph.name} className="rounded-xl border border-line p-4">
                  <p className="font-mono text-[0.62rem] text-red-400">
                    {String(i + 1).padStart(2, '0')} · {ph.days}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-text-0">{ph.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-text-2">{ph.body}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="rating" num="06" title="Risk rating: CVSS v4.0 plus business impact">
            <p className="mt-4 leading-relaxed text-text-1">{report.rating.intro}</p>
            <Table caption="Risk rating bands">
              <thead>
                <tr>
                  <Th>Risk</Th>
                  <Th>CVSS v4.0</Th>
                  <Th>Meaning and fix window</Th>
                </tr>
              </thead>
              <tbody>
                {report.rating.bands.map((b) => (
                  <tr key={b.sev}>
                    <Td>
                      <SeverityBadge severity={b.sev} />
                    </Td>
                    <Td className="font-mono text-xs">{b.cvss}</Td>
                    <Td>{b.meaning}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Section>

          <Section id="findings" num="07" title="Findings">
            <Table caption="Summary of findings" min="40rem">
              <thead>
                <tr>
                  <Th>ID</Th>
                  <Th>Finding</Th>
                  <Th>Risk</Th>
                  <Th>CVSS</Th>
                  <Th>Retest</Th>
                </tr>
              </thead>
              <tbody>
                {findings.map((f) => (
                  <tr key={f.id}>
                    <Td className="font-mono text-xs">
                      <a href={`#${f.id.toLowerCase()}`} className="text-red-400 underline decoration-red-400/40 underline-offset-2 hover:decoration-red-400">
                        {f.id}
                      </a>
                    </Td>
                    <Td className="text-text-0">{f.title}</Td>
                    <Td>
                      <SeverityBadge severity={f.risk} />
                    </Td>
                    <Td className="font-mono text-xs">{f.cvss.score.toFixed(1)}</Td>
                    <Td className={f.retest.status === 'Fixed' ? 'text-success' : f.retest.status === 'Open' ? 'text-warning' : ''}>{f.retest.status}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-text-2">Filter the detailed findings:</p>
              <SeverityFilter counts={Object.fromEntries(sevs.map((s) => [s, counts[s]]))} />
            </div>
            <div className="mt-6 grid gap-6 [&>*]:min-w-0">
              {findings.map((f) => (
                <FindingDetail key={f.id} f={f} />
              ))}
            </div>
          </Section>

          <Section id="roadmap" num="08" title="Remediation roadmap">
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {report.roadmap.map((r, i) => (
                <li key={r.when} className="relative rounded-2xl border border-line bg-bg-1 p-6">
                  <p className="font-mono text-[0.65rem] tracking-[0.2em] text-red-400 uppercase">
                    Phase {i + 1} · {r.when}
                  </p>
                  <p className="mt-2 font-semibold text-text-0">{r.title}</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-text-1">
                    {r.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-red-400" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="retest" num="09" title="Retest letter">
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-success/30 bg-bg-1 p-6 md:p-10">
              <Watermark />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <Logo className="h-5 w-auto" />
                  <span className="font-mono text-xs text-text-2">{report.retestDate}</span>
                </div>
                <p className="mt-8 font-display text-2xl font-bold text-text-0">Retest letter</p>
                <p className="mt-4 text-sm leading-relaxed text-text-1">
                  Zenforce retested the findings reported in {report.reportId} for {report.client} on {report.retestDate}, using the original proof-of-concept steps against the remediated staging and production environments. Results:
                </p>
                <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
                  {findings.map((f) => (
                    <li key={f.id} className="flex items-center justify-between gap-3 rounded-lg border border-line px-3 py-2">
                      <span className="font-mono text-xs text-text-1">
                        {f.id} · {sevLabel[f.risk]}
                      </span>
                      <span className={cn('font-mono text-xs', f.retest.status === 'Fixed' ? 'text-success' : f.retest.status === 'Open' ? 'text-warning' : 'text-text-0')}>{f.retest.status}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-text-1">
                  All critical and high-risk findings are verified as remediated. This letter confirms retest results at the date above only; it is not a certification of overall security, and new issues may arise as systems change.
                </p>
                <p className="mt-6 font-mono text-xs text-text-2">Signed: Engagement lead, Zenforce · SAMPLE — not a real attestation</p>
              </div>
            </div>
          </Section>

          <section id="download" aria-labelledby="download-h" className="scroll-mt-32 pt-14">
            <div className="grid gap-8 rounded-2xl border border-red-500/30 bg-gradient-to-br from-red-500/[0.08] to-transparent p-6 md:p-10 lg:grid-cols-2">
              <div>
                <Eyebrow>Free PDF · 20+ pages</Eyebrow>
                <h2 id="download-h" className="mt-4 text-2xl font-bold md:text-3xl">
                  Download the sample VAPT report PDF
                </h2>
                <p className="mt-4 text-text-1">The branded PDF has everything on this page, laid out for printing and sharing with your team or auditor, with a SAMPLE watermark on every page.</p>
                <ul className="mt-5 space-y-2 text-sm text-text-1">
                  {['Executive summary and heat-map for leadership', 'All 10 findings with PoC, impact and fixes', 'Remediation roadmap and retest letter'].map((x) => (
                    <li key={x} className="flex gap-2">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <GatedDownload asset="sample-vapt-report" cta="Download the sample report" />
            </div>
          </section>
        </div>
      </div>

      <FaqSection faqs={faqs} title="Sample report FAQs" />
      <FinalCta title="Want this report for" highlight="your app" suffix="?" description="Tell us what you’re building. You’ll get a scoped plan and a fixed quote, usually within 24 hours." />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: 'Sample VAPT report: Northwind Pay (fictional)',
          description: 'A complete sample web application and API penetration test report for a fictional payments company.',
          url: absoluteUrl(path),
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          dateModified: '2026-12-09',
          isAccessibleForFree: true,
        }}
      />
    </>
  )
}
