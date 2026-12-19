'use client'

import { useMemo, useState } from 'react'
import Link from '@/components/ui/SiteLink'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

export type HubCase = { slug: string; title: string; industry: string; services: string[]; summary: string; result: string; counts: { critical: number; high: number } }

function Chips({ label, options, value, onChange }: { label: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {['All', ...options].map((o) => {
          const active = value === o
          return (
            <button
              key={o}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                active ? 'border-red-500 bg-red-500/15 text-text-0' : 'border-line text-text-1 hover:border-line-strong hover:text-text-0',
              )}
            >
              {o}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

/** Case-study grid with service and industry filters. All cards are server-rendered; filters only hide. */
export function CaseStudyHub({ cases, services, industries }: { cases: HubCase[]; services: readonly string[]; industries: readonly string[] }) {
  const [service, setService] = useState('All')
  const [industry, setIndustry] = useState('All')
  const visible = useMemo(
    () => new Set(cases.filter((c) => (service === 'All' || c.services.includes(service)) && (industry === 'All' || c.industry === industry)).map((c) => c.slug)),
    [cases, service, industry],
  )
  return (
    <div>
      <div className="grid gap-6 rounded-2xl border border-line bg-bg-1 p-5 md:grid-cols-2 md:p-6">
        <Chips label="Service" options={services} value={service} onChange={setService} />
        <Chips label="Industry" options={industries} value={industry} onChange={setIndustry} />
      </div>
      <p role="status" className="mt-6 font-mono text-xs text-text-2">
        Showing {visible.size} of {cases.length} case studies
      </p>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {cases.map((c) => (
          <li key={c.slug} hidden={!visible.has(c.slug)} className="group relative flex flex-col rounded-2xl border border-line bg-bg-1/60 p-6 transition-colors hover:border-red-500/50 md:p-7">
            <p className="font-mono text-[0.65rem] tracking-wide text-text-2 uppercase">Illustrative · anonymised · {c.industry}</p>
            <h3 className="mt-3 font-display text-xl leading-snug font-semibold text-text-0 group-hover:text-red-400">
              <Link href={`/case-studies/${c.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                {c.title}
              </Link>
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-text-1">{c.summary}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {c.services.map((s) => (
                <span key={s} className="rounded-md border border-line px-2 py-0.5 text-[0.7rem] text-text-2">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
              <p className="flex gap-2 text-sm text-success">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{c.result}</span>
              </p>
              {c.counts.critical + c.counts.high > 0 && (
                <span className="shrink-0 font-mono text-[0.7rem] text-text-2">
                  {c.counts.critical} crit · {c.counts.high} high
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
      {visible.size === 0 && (
        <p className="mt-6 rounded-2xl border border-line p-6 text-sm text-text-1">
          No case study matches both filters yet.{' '}
          <button type="button" onClick={() => (setService('All'), setIndustry('All'))} className="text-red-400 underline underline-offset-4">
            Clear filters
          </button>
        </p>
      )}
    </div>
  )
}
