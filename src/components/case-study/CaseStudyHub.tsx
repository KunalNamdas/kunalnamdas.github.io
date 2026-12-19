'use client'

import { useMemo, useState } from 'react'
import Link from '@/components/ui/SiteLink'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

export type HubCase = {
  slug: string
  title: string
  industry: string
  services: string[]
  summary: string
  result: string
  counts: { critical: number; high: number }
}

function Chips({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly string[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">{label}</legend>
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
                active
                  ? 'text-text-0 border-red-500 bg-red-500/15'
                  : 'border-line text-text-1 hover:border-line-strong hover:text-text-0',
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
export function CaseStudyHub({
  cases,
  services,
  industries,
}: {
  cases: HubCase[]
  services: readonly string[]
  industries: readonly string[]
}) {
  const [service, setService] = useState('All')
  const [industry, setIndustry] = useState('All')
  const visible = useMemo(
    () =>
      new Set(
        cases
          .filter(
            (c) =>
              (service === 'All' || c.services.includes(service)) &&
              (industry === 'All' || c.industry === industry),
          )
          .map((c) => c.slug),
      ),
    [cases, service, industry],
  )
  return (
    <div>
      <div className="border-line bg-bg-1 grid gap-6 rounded-2xl border p-5 md:grid-cols-2 md:p-6">
        <Chips label="Service" options={services} value={service} onChange={setService} />
        <Chips label="Industry" options={industries} value={industry} onChange={setIndustry} />
      </div>
      <p role="status" className="text-text-2 mt-6 font-mono text-xs">
        Showing {visible.size} of {cases.length} case studies
      </p>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {cases.map((c) => (
          <li
            key={c.slug}
            hidden={!visible.has(c.slug)}
            className="group border-line bg-bg-1/60 relative flex flex-col rounded-2xl border p-6 transition-colors hover:border-red-500/50 md:p-7"
          >
            <p className="text-text-2 font-mono text-[0.65rem] tracking-wide uppercase">
              Illustrative · anonymised · {c.industry}
            </p>
            <h3 className="font-display text-text-0 mt-3 text-xl leading-snug font-semibold group-hover:text-red-400">
              <Link
                href={`/case-studies/${c.slug}`}
                className="after:absolute after:inset-0 after:rounded-2xl"
              >
                {c.title}
              </Link>
            </h3>
            <p className="text-text-1 mt-3 flex-1 text-sm leading-relaxed">{c.summary}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {c.services.map((s) => (
                <span key={s} className="border-line text-text-2 rounded-md border px-2 py-0.5 text-[0.7rem]">
                  {s}
                </span>
              ))}
            </div>
            <div className="border-line mt-5 flex items-center justify-between gap-4 border-t pt-4">
              <p className="text-success flex gap-2 text-sm">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{c.result}</span>
              </p>
              {c.counts.critical + c.counts.high > 0 && (
                <span className="text-text-2 shrink-0 font-mono text-[0.7rem]">
                  {c.counts.critical} crit · {c.counts.high} high
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
      {visible.size === 0 && (
        <p className="border-line text-text-1 mt-6 rounded-2xl border p-6 text-sm">
          No case study matches both filters yet.{' '}
          <button
            type="button"
            onClick={() => (setService('All'), setIndustry('All'))}
            className="text-red-400 underline underline-offset-4"
          >
            Clear filters
          </button>
        </p>
      )}
    </div>
  )
}
