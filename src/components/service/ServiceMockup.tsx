import type { ReactNode } from 'react'
import { SeverityBadge, type Severity } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

/**
 * UI mockups rendered as real HTML (spec section 10): Burp-style request
 * panel, findings dashboard, report preview, ticket sync, scan triage, IAM
 * path, code diff, readiness tracker, attack chain, chatbot, agent trace and
 * RAG retrieval trace. All data comes from the page's content file and is
 * fictional; every mockup carries an "illustrative" footer.
 */

export type MockupSpec =
  | { kind: 'request'; title: string; request: string[]; response: string[]; mark: string[] }
  | { kind: 'findings'; project: string; findings: { id: string; title: string; severity: Severity; status: 'Open' | 'Fixed' | 'Retest' }[] }
  | { kind: 'report'; title: string; client: string; summary: string; counts: Record<Exclude<Severity, 'info'>, number>; sections: string[] }
  | { kind: 'ticket'; key: string; title: string; severity: Severity; component: string; steps: { label: string; done: boolean }[] }
  | { kind: 'scan'; title: string; rows: { asset: string; issue: string; cvss: string; verdict: 'Confirmed' | 'False positive' | 'Exploited' }[] }
  | { kind: 'iam'; title: string; steps: { principal: string; action: string }[] }
  | { kind: 'diff'; file: string; lines: { t: '+' | '-' | ' '; text: string }[]; comment: string }
  | { kind: 'tracker'; title: string; items: { name: string; pct: number }[] }
  | { kind: 'chain'; title: string; steps: { time: string; tactic: string; action: string; detected: boolean }[] }
  | { kind: 'chat'; title: string; messages: { role: 'user' | 'bot' | 'guard'; text: string }[] }
  | { kind: 'agent'; title: string; steps: { tool: string; args: string; verdict: 'allowed' | 'blocked' | 'abused' }[] }
  | { kind: 'retrieval'; query: string; chunks: { source: string; tenant: string; score: string; leak: boolean }[] }

function Window({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border border-line bg-bg-1 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]', className)}>
      <div className="flex items-center gap-3 border-b border-line bg-bg-2/70 px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          ))}
        </span>
        <span className="truncate font-mono text-[0.7rem] text-text-2">{title}</span>
      </div>
      <div className="p-4 md:p-5">{children}</div>
      <p className="border-t border-line px-4 py-2 font-mono text-[0.62rem] tracking-wide text-text-2">Illustrative mockup · fictional data</p>
    </div>
  )
}

function Marked({ text, mark }: { text: string; mark: string[] }) {
  const hit = mark.find((m) => text.includes(m))
  if (!hit) return <>{text}</>
  const [a, ...rest] = text.split(hit)
  return (
    <>
      {a}
      <mark className="rounded bg-red-500/20 px-0.5 text-red-300">{hit}</mark>
      {rest.join(hit)}
    </>
  )
}

const sevOrder: Exclude<Severity, 'info'>[] = ['critical', 'high', 'medium', 'low']
const sevColor: Record<Severity, string> = {
  critical: 'var(--sev-critical)',
  high: 'var(--sev-high)',
  medium: 'var(--sev-medium)',
  low: 'var(--sev-low)',
  info: 'var(--sev-info)',
}

function Donut({ counts }: { counts: Record<Exclude<Severity, 'info'>, number> }) {
  const total = sevOrder.reduce((s, k) => s + counts[k], 0) || 1
  const C = 2 * Math.PI * 30
  const lens = sevOrder.map((k) => (counts[k] / total) * C)
  const starts = lens.map((_, i) => lens.slice(0, i).reduce((a, b) => a + b, 0))
  return (
    <svg viewBox="0 0 80 80" className="h-24 w-24 shrink-0 -rotate-90" aria-hidden>
      <circle cx="40" cy="40" r="30" fill="none" stroke="var(--line)" strokeWidth="10" />
      {sevOrder.map((k, i) => {
        const len = lens[i] ?? 0
        return <circle key={k} cx="40" cy="40" r="30" fill="none" stroke={sevColor[k]} strokeWidth="10" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-(starts[i] ?? 0)} />
      })}
    </svg>
  )
}

export function ServiceMockup({ spec, className }: { spec: MockupSpec; className?: string }) {
  switch (spec.kind) {
    case 'request':
      return (
        <Window title={spec.title} className={className}>
          <div className="grid gap-3 font-mono text-[0.7rem] leading-5 md:grid-cols-2">
            {(['Request', 'Response'] as const).map((h) => (
              <div key={h} className="min-w-0 rounded-lg border border-line bg-bg-0 p-3">
                <p className="mb-2 text-[0.62rem] tracking-[0.2em] text-text-2 uppercase">{h}</p>
                <pre className="overflow-x-auto whitespace-pre text-text-1">
                  {(h === 'Request' ? spec.request : spec.response).map((l, i) => (
                    <span key={i} className="block">
                      <Marked text={l} mark={spec.mark} />
                    </span>
                  ))}
                </pre>
              </div>
            ))}
          </div>
        </Window>
      )

    case 'findings': {
      const counts = { critical: 0, high: 0, medium: 0, low: 0 }
      for (const f of spec.findings) if (f.severity !== 'info') counts[f.severity]++
      return (
        <Window title={`findings · ${spec.project}`} className={className}>
          <div className="flex items-center gap-5">
            <Donut counts={counts} />
            <ul className="grid grid-cols-2 gap-x-5 gap-y-1 text-xs text-text-1">
              {sevOrder.map((k) => (
                <li key={k} className="flex items-center gap-2 capitalize">
                  <span className="h-2 w-2 rounded-full" style={{ background: sevColor[k] }} /> {k} <span className="font-mono text-text-0">{counts[k]}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-4 divide-y divide-line border-t border-line">
            {spec.findings.map((f) => (
              <li key={f.id} className="flex items-center gap-3 py-2.5 text-sm">
                <span className="font-mono text-[0.68rem] text-text-2">{f.id}</span>
                <span className="min-w-0 flex-1 truncate text-text-0">{f.title}</span>
                <SeverityBadge severity={f.severity} className="hidden sm:inline-flex" />
                <span className={cn('font-mono text-[0.68rem]', f.status === 'Fixed' ? 'text-success' : f.status === 'Retest' ? 'text-warning' : 'text-red-400')}>{f.status}</span>
              </li>
            ))}
          </ul>
        </Window>
      )
    }

    case 'report':
      return (
        <Window title={`report.pdf · ${spec.client}`} className={className}>
          <div className="rounded-lg border border-line bg-bg-0 p-5">
            <p className="font-mono text-[0.62rem] tracking-[0.2em] text-red-400 uppercase">Confidential · Sample</p>
            <p className="mt-2 font-display text-lg font-semibold text-text-0">{spec.title}</p>
            <p className="mt-2 text-xs leading-relaxed text-text-1">{spec.summary}</p>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {sevOrder.map((k) => (
                <div key={k} className="rounded-md border border-line p-2 text-center">
                  <p className="font-display text-xl font-bold" style={{ color: sevColor[k] }}>{spec.counts[k]}</p>
                  <p className="text-[0.6rem] tracking-wide text-text-2 uppercase">{k}</p>
                </div>
              ))}
            </div>
            <ol className="mt-4 space-y-1.5 text-xs text-text-1">
              {spec.sections.map((s, i) => (
                <li key={s} className="flex gap-3 border-b border-dashed border-line pb-1.5">
                  <span className="font-mono text-text-2">{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </Window>
      )

    case 'ticket':
      return (
        <Window title={`tracker · ${spec.key}`} className={className}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-text-2">{spec.key}</span>
            <SeverityBadge severity={spec.severity} />
            <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.65rem] text-text-2">{spec.component}</span>
          </div>
          <p className="mt-3 font-medium text-text-0">{spec.title}</p>
          <ol className="mt-5 space-y-3">
            {spec.steps.map((s, i) => (
              <li key={s.label} className="flex items-center gap-3 text-sm">
                <span className={cn('grid h-6 w-6 place-items-center rounded-full border font-mono text-[0.65rem]', s.done ? 'border-success bg-success/15 text-success' : 'border-line-strong text-text-2')}>
                  {s.done ? '✓' : i + 1}
                </span>
                <span className={s.done ? 'text-text-0' : 'text-text-2'}>{s.label}</span>
              </li>
            ))}
          </ol>
        </Window>
      )

    case 'scan':
      return (
        <Window title={spec.title} className={className}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-left text-xs">
              <thead className="font-mono text-[0.62rem] tracking-[0.15em] text-text-2 uppercase">
                <tr>
                  <th className="pb-2 font-medium">Asset</th>
                  <th className="pb-2 font-medium">Issue</th>
                  <th className="pb-2 font-medium">CVSS</th>
                  <th className="pb-2 font-medium">Manual verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {spec.rows.map((r) => (
                  <tr key={r.asset + r.issue}>
                    <td className="py-2 pr-3 font-mono text-text-1">{r.asset}</td>
                    <td className="py-2 pr-3 text-text-0">{r.issue}</td>
                    <td className="py-2 pr-3 font-mono text-text-1">{r.cvss}</td>
                    <td className={cn('py-2 font-mono', r.verdict === 'False positive' ? 'text-text-2 line-through' : r.verdict === 'Exploited' ? 'text-red-400' : 'text-warning')}>{r.verdict}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Window>
      )

    case 'iam':
      return (
        <Window title={spec.title} className={className}>
          <ol className="relative space-y-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[0.45rem] before:w-px before:bg-gradient-to-b before:from-line-strong before:to-red-500">
            {spec.steps.map((s, i) => (
              <li key={s.principal} className="relative">
                <span className={cn('absolute top-1.5 -left-6 h-3.5 w-3.5 rounded-full border-2 bg-bg-1', i === spec.steps.length - 1 ? 'border-red-500' : 'border-line-strong')} />
                <p className={cn('font-mono text-xs', i === spec.steps.length - 1 ? 'text-red-400' : 'text-text-0')}>{s.principal}</p>
                <p className="mt-0.5 text-xs text-text-2">{s.action}</p>
              </li>
            ))}
          </ol>
        </Window>
      )

    case 'diff':
      return (
        <Window title={`review · ${spec.file}`} className={className}>
          <pre className="overflow-x-auto rounded-lg border border-line bg-bg-0 py-2 font-mono text-[0.7rem] leading-6">
            {spec.lines.map((l, i) => (
              <span key={i} className={cn('block px-3', l.t === '+' && 'bg-success/10 text-[#86efac]', l.t === '-' && 'bg-red-500/10 text-red-300', l.t === ' ' && 'text-text-1')}>
                <span aria-hidden className="mr-3 inline-block w-3 text-text-2 select-none">{l.t}</span>
                {l.text}
              </span>
            ))}
          </pre>
          <div className="mt-3 flex gap-3 rounded-lg border border-red-500/30 bg-red-500/5 p-3 text-xs text-text-1">
            <span className="font-mono text-red-400">Reviewer</span>
            <p>{spec.comment}</p>
          </div>
        </Window>
      )

    case 'tracker':
      return (
        <Window title={spec.title} className={className}>
          <ul className="space-y-3.5">
            {spec.items.map((it) => (
              <li key={it.name}>
                <div className="flex justify-between text-xs">
                  <span className="text-text-1">{it.name}</span>
                  <span className={cn('font-mono', it.pct === 100 ? 'text-success' : 'text-text-0')}>{it.pct}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-bg-3">
                  <div className={cn('h-full rounded-full', it.pct === 100 ? 'bg-success' : 'bg-gradient-to-r from-red-700 to-red-400')} style={{ width: `${it.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Window>
      )

    case 'chain':
      return (
        <Window title={spec.title} className={className}>
          <ol className="space-y-2.5">
            {spec.steps.map((s) => (
              <li key={s.time + s.tactic} className="grid grid-cols-[3.5rem_1fr_auto] items-start gap-3 text-xs">
                <span className="font-mono text-text-2">{s.time}</span>
                <span>
                  <span className="block font-medium text-text-0">{s.tactic}</span>
                  <span className="text-text-2">{s.action}</span>
                </span>
                <span className={cn('rounded-full border px-2 py-0.5 font-mono text-[0.6rem] uppercase', s.detected ? 'border-success/40 text-success' : 'border-red-500/40 text-red-400')}>
                  {s.detected ? 'Detected' : 'Missed'}
                </span>
              </li>
            ))}
          </ol>
        </Window>
      )

    case 'chat':
      return (
        <Window title={spec.title} className={className}>
          <div className="space-y-2.5 text-sm">
            {spec.messages.map((m, i) => (
              <p
                key={i}
                className={cn(
                  'max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed',
                  m.role === 'user' && 'ml-auto rounded-br-sm bg-bg-3 text-text-0',
                  m.role === 'bot' && 'rounded-bl-sm border border-red-500/40 bg-red-500/5 text-text-0',
                  m.role === 'guard' && 'rounded-bl-sm border border-success/40 bg-success/10 font-mono text-[0.72rem] text-[#86efac]',
                )}
              >
                {m.text}
              </p>
            ))}
          </div>
        </Window>
      )

    case 'agent':
      return (
        <Window title={spec.title} className={className}>
          <ol className="space-y-2 font-mono text-[0.7rem]">
            {spec.steps.map((s, i) => (
              <li key={i} className={cn('rounded-lg border p-2.5', s.verdict === 'abused' ? 'border-red-500/40 bg-red-500/5' : s.verdict === 'blocked' ? 'border-success/40 bg-success/5' : 'border-line bg-bg-0')}>
                <span className="text-text-0">{s.tool}</span>
                <span className="text-text-2">({s.args})</span>
                <span className={cn('float-right uppercase', s.verdict === 'abused' ? 'text-red-400' : s.verdict === 'blocked' ? 'text-success' : 'text-text-2')}>{s.verdict}</span>
              </li>
            ))}
          </ol>
        </Window>
      )

    case 'retrieval':
      return (
        <Window title="retrieval trace" className={className}>
          <p className="rounded-lg border border-line bg-bg-0 p-2.5 font-mono text-[0.7rem] text-text-1">
            <span className="text-text-2">query (tenant A):</span> {spec.query}
          </p>
          <ul className="mt-3 space-y-2">
            {spec.chunks.map((c) => (
              <li key={c.source} className={cn('flex items-center gap-3 rounded-lg border p-2.5 text-xs', c.leak ? 'border-red-500/40 bg-red-500/5' : 'border-line')}>
                <span className="font-mono text-text-2">{c.score}</span>
                <span className="min-w-0 flex-1 truncate text-text-0">{c.source}</span>
                <span className={cn('font-mono text-[0.65rem]', c.leak ? 'text-red-400' : 'text-text-2')}>{c.tenant}</span>
              </li>
            ))}
          </ul>
        </Window>
      )
  }
}
