import type { ReactNode } from 'react'
import type { Mockup } from '@/data/sample-report'
import { cn } from '@/lib/utils'

/** Renders text with [[segments]] as solid redaction bars (screen readers hear "redacted"). */
export function Redacted({ text }: { text: string }) {
  const parts = text.split(/(\[\[[^\]]*\]\])/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('[[') ? (
          <span key={i} className="mx-px inline-block rounded-[2px] bg-text-2/70 align-middle leading-none text-transparent select-none" aria-label="redacted" role="img">
            {part.slice(2, -2).replace(/./g, '█')}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}

function Window({ title, children, className }: { title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-line bg-bg-0 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]', className)}>
      <div className="flex items-center gap-2 border-b border-line bg-bg-2/60 px-3 py-2">
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
        </span>
        <span className="min-w-0 truncate font-mono text-[0.68rem] text-text-2">{title}</span>
      </div>
      {children}
    </div>
  )
}

function Code({ text, tone }: { text: string; tone?: 'req' | 'res' }) {
  return (
    <pre className="overflow-x-auto p-4 font-mono text-[0.72rem] leading-relaxed whitespace-pre text-text-1" tabIndex={0}>
      {text.split('\n').map((line, i) => (
        <div key={i} className={cn(i === 0 && (tone === 'req' ? 'text-text-0' : 'text-success'))}>
          <Redacted text={line || ' '} />
        </div>
      ))}
    </pre>
  )
}

/**
 * Proof-of-concept "screenshots", drawn as UI mockups so nothing real is
 * shown and every sensitive value is visibly redacted.
 */
export function PocMockup({ mockup, caption }: { mockup: Mockup; caption: string }) {
  let body: ReactNode
  switch (mockup.kind) {
    case 'http':
      body = (
        <Window title="Intercepting proxy · request / response">
          <div className="grid divide-y divide-line lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <div className="min-w-0">
              <p className="border-b border-line px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.2em] text-text-2 uppercase">Request</p>
              <Code text={mockup.request} tone="req" />
            </div>
            <div className="min-w-0">
              <p className="border-b border-line px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.2em] text-text-2 uppercase">Response</p>
              <Code text={mockup.response} tone="res" />
            </div>
          </div>
        </Window>
      )
      break
    case 'table':
      body = (
        <Window title={mockup.title}>
          <div className="overflow-x-auto" tabIndex={0}>
            <table className="w-full min-w-[26rem] font-mono text-[0.72rem]">
              <thead>
                <tr className="text-left text-text-2">
                  {mockup.columns.map((c) => (
                    <th key={c} scope="col" className="border-b border-line px-4 py-2 font-medium">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockup.rows.map((r, i) => (
                  <tr key={i} className={cn('text-text-1', i === mockup.highlightRow && 'bg-red-500/15 text-text-0')}>
                    {r.map((cell, j) => (
                      <td key={j} className="border-b border-line/60 px-4 py-2">
                        <Redacted text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Window>
      )
      break
    case 'browser':
      body = (
        <Window title={<Redacted text={mockup.url} />}>
          <div className="relative min-h-44 p-5">
            <p className="font-semibold text-text-0">
              <Redacted text={mockup.heading} />
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-text-1">
              {mockup.lines.map((l) => (
                <li key={l}>
                  <Redacted text={l} />
                </li>
              ))}
            </ul>
            {mockup.alert && (
              <div className="absolute inset-x-6 top-1/2 mx-auto max-w-sm -translate-y-1/3 rounded-lg border border-line-strong bg-bg-2 p-4 shadow-2xl">
                <p className="text-xs text-text-0">{mockup.alert}</p>
                <span className="mt-3 ml-auto block w-fit rounded bg-red-500 px-3 py-1 text-[0.7rem] font-medium text-white">OK</span>
              </div>
            )}
          </div>
        </Window>
      )
      break
    case 'chat':
      body = (
        <Window title="Support assistant · dashboard widget">
          <div className="space-y-3 p-4">
            {mockup.messages.map((msg, i) => (
              <p key={i} className={cn('max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.8rem] leading-relaxed', msg.from === 'user' ? 'ml-auto bg-red-500/20 text-text-0' : 'bg-bg-2 font-mono text-[0.72rem] text-text-1')}>
                <span className="sr-only">{msg.from === 'user' ? 'Tester: ' : 'Assistant: '}</span>
                <Redacted text={msg.text} />
              </p>
            ))}
          </div>
        </Window>
      )
      break
  }
  return (
    <figure className="mt-4">
      {body}
      <figcaption className="mt-2 text-xs text-text-2">Mockup, sensitive values redacted: {caption}</figcaption>
    </figure>
  )
}
