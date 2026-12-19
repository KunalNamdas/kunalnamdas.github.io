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
          <span
            key={i}
            className="bg-text-2/70 mx-px inline-block rounded-[2px] align-middle leading-none text-transparent select-none"
            aria-label="redacted"
            role="img"
          >
            {part.slice(2, -2).replace(/./g, '█')}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}

function Window({
  title,
  children,
  className,
}: {
  title: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'border-line bg-bg-0 overflow-hidden rounded-xl border shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]',
        className,
      )}
    >
      <div className="border-line bg-bg-2/60 flex items-center gap-2 border-b px-3 py-2">
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
        </span>
        <span className="text-text-2 min-w-0 truncate font-mono text-[0.68rem]">{title}</span>
      </div>
      {children}
    </div>
  )
}

function Code({ text, tone }: { text: string; tone?: 'req' | 'res' }) {
  return (
    <pre
      className="text-text-1 overflow-x-auto p-4 font-mono text-[0.72rem] leading-relaxed whitespace-pre"
      tabIndex={0}
    >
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
          <div className="divide-line grid divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <div className="min-w-0">
              <p className="border-line text-text-2 border-b px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.2em] uppercase">
                Request
              </p>
              <Code text={mockup.request} tone="req" />
            </div>
            <div className="min-w-0">
              <p className="border-line text-text-2 border-b px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.2em] uppercase">
                Response
              </p>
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
                <tr className="text-text-2 text-left">
                  {mockup.columns.map((c) => (
                    <th key={c} scope="col" className="border-line border-b px-4 py-2 font-medium">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockup.rows.map((r, i) => (
                  <tr
                    key={i}
                    className={cn('text-text-1', i === mockup.highlightRow && 'text-text-0 bg-red-500/15')}
                  >
                    {r.map((cell, j) => (
                      <td key={j} className="border-line/60 border-b px-4 py-2">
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
            <p className="text-text-0 font-semibold">
              <Redacted text={mockup.heading} />
            </p>
            <ul className="text-text-1 mt-3 space-y-1.5 text-sm">
              {mockup.lines.map((l) => (
                <li key={l}>
                  <Redacted text={l} />
                </li>
              ))}
            </ul>
            {mockup.alert && (
              <div className="border-line-strong bg-bg-2 absolute inset-x-6 top-1/2 mx-auto max-w-sm -translate-y-1/3 rounded-lg border p-4 shadow-2xl">
                <p className="text-text-0 text-xs">{mockup.alert}</p>
                <span className="mt-3 ml-auto block w-fit rounded bg-red-500 px-3 py-1 text-[0.7rem] font-medium text-white">
                  OK
                </span>
              </div>
            )}
          </div>
        </Window>
      )
      break
    case 'chat':
      body = (
        <Window title={mockup.title ?? 'Support assistant · dashboard widget'}>
          <div className="space-y-3 p-4">
            {mockup.messages.map((msg, i) => (
              <p
                key={i}
                className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.8rem] leading-relaxed',
                  msg.from === 'user'
                    ? 'text-text-0 ml-auto bg-red-500/20'
                    : 'bg-bg-2 text-text-1 font-mono text-[0.72rem]',
                )}
              >
                <span className="sr-only">{msg.from === 'user' ? 'Tester: ' : 'Assistant: '}</span>
                <Redacted text={msg.text} />
              </p>
            ))}
          </div>
        </Window>
      )
      break
    case 'terminal':
      body = (
        <Window title={mockup.title}>
          <pre
            className="overflow-x-auto p-4 font-mono text-[0.72rem] leading-relaxed whitespace-pre"
            tabIndex={0}
          >
            {mockup.lines.map((line, i) => (
              <span key={i} className={cn('block', line.startsWith('$') ? 'text-red-300' : 'text-text-1')}>
                <Redacted text={line || ' '} />
              </span>
            ))}
          </pre>
        </Window>
      )
      break
  }
  return (
    <figure className="mt-4">
      {body}
      <figcaption className="text-text-2 mt-2 text-xs">
        Mockup, sensitive values redacted: {caption}
      </figcaption>
    </figure>
  )
}
