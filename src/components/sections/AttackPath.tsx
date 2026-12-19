'use client'

import { useRef } from 'react'
import { Eyebrow } from '@/components/ui/Section'
import { useLazyGsap } from '@/lib/gsap'

const nodes = [
  { label: 'Phishing email', sub: 'Entry point', body: 'A convincing invoice email lands in a finance inbox.', icon: 'M3 6h18v12H3zM3 6l9 7 9-7' },
  { label: 'Laptop', sub: 'Foothold', body: 'One click runs a payload on a developer’s or employee’s machine.', icon: 'M5 6h14v9H5zM3 18h18' },
  { label: 'Session', sub: 'Token theft', body: 'Browser session cookies are stolen. MFA is skipped entirely.', icon: 'M8 14a4 4 0 1 1 3-6.7L20 7v3h-2v2h-2v2h-3.3A4 4 0 0 1 8 14z' },
  { label: 'Connected apps', sub: 'Lateral movement', body: 'Email, chat, code and cloud consoles trust that session.', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { label: 'Business data', sub: 'Crown jewels', body: 'Customer PII, source code and payment records walk out.', icon: 'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3' },
]

const fixes = ['Phishing simulation + reporting', 'EDR & hardening review', 'Session binding, short-lived tokens', 'Least-privilege SSO scopes', 'Segmentation, DLP & monitoring']

function Graph({ vertical }: { vertical: boolean }) {
  const W = vertical ? 360 : 1000
  const H = vertical ? 860 : 300
  const pos = nodes.map((_, i) => (vertical ? { x: 90, y: 80 + i * 175 } : { x: 100 + i * 200, y: 120 }))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Attack path from a phishing email to business data, broken at each step by Zenforce controls">
      {pos.slice(0, -1).map((p, i) => {
        const q = pos[i + 1]!
        const d = `M${p.x} ${p.y} L${q.x} ${q.y}`
        const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2
        return (
          <g key={`e${i}`} data-edge={i}>
            <path d={d} stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="4 6" fill="none" />
            <path d={d} className="ap-lit" stroke="var(--red-400)" strokeWidth="2" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
            <g className="ap-cut" opacity="0" transform={`translate(${mx} ${my})`}>
              <circle r="11" fill="var(--bg-1)" stroke="var(--success)" strokeWidth="1.5" />
              <path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="var(--success)" strokeWidth="2" />
            </g>
          </g>
        )
      })}
      {pos.map((p, i) => (
        <g key={`n${i}`} data-node={i} transform={`translate(${p.x} ${p.y})`}>
          <circle r="36" fill="var(--bg-2)" stroke="var(--line-strong)" strokeWidth="1.5" />
          <circle r="36" className="ap-lit" fill="rgba(225,6,0,0.15)" stroke="var(--red-400)" strokeWidth="2" opacity="0" />
          <circle r="36" className="ap-safe" fill="rgba(34,197,94,0.12)" stroke="var(--success)" strokeWidth="2" opacity="0" />
          {i === nodes.length - 1 && <circle r="46" className="ap-lit" fill="none" stroke="var(--red-400)" strokeOpacity="0.4" opacity="0" />}
          <g transform="translate(-16.8 -16.8) scale(1.4)">
            <path d={nodes[i]!.icon} fill="none" stroke="var(--text-0)" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
          </g>
          <text x={vertical ? 58 : 0} y={vertical ? -4 : 64} textAnchor={vertical ? 'start' : 'middle'} fill="var(--text-0)" fontSize="15" fontWeight="600" fontFamily="var(--font-space-grotesk)">
            {nodes[i]!.label}
          </text>
          <text x={vertical ? 58 : 0} y={vertical ? 16 : 84} textAnchor={vertical ? 'start' : 'middle'} fill="var(--text-2)" fontSize="11" fontFamily="var(--font-jetbrains)" letterSpacing="1.5">
            {nodes[i]!.sub.toUpperCase()}
          </text>
          {vertical && (
            <foreignObject x="58" y="26" width="270" height="80">
              <p className="text-[12.5px] leading-snug text-text-1">{nodes[i]!.body}</p>
            </foreignObject>
          )}
        </g>
      ))}
    </svg>
  )
}

/** Section 8.10: scroll-driven attack path; nodes light up, then Zenforce breaks the chain. */
export function AttackPath() {
  const root = useRef<HTMLElement>(null)

  useLazyGsap(
    root,
    ({ gsap }) => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q('[data-graph]')[0], start: 'top 75%', end: 'bottom 35%', scrub: 0.8 },
        })
        nodes.forEach((_, i) => {
          tl.to(q(`[data-node="${i}"] .ap-lit`), { opacity: 1, duration: 0.5 })
          if (i < nodes.length - 1) tl.to(q(`[data-edge="${i}"] .ap-lit`), { strokeDashoffset: 0, duration: 0.6 })
        })
        tl.to(q('[data-breach]'), { opacity: 1, duration: 0.4 }, '<')
        tl.to({}, { duration: 0.4 })
        tl.to(q('.ap-lit'), { opacity: 0, duration: 0.6 })
        tl.to(q('.ap-safe'), { opacity: 1, duration: 0.6 }, '<')
        tl.to(q('.ap-cut'), { opacity: 1, duration: 0.5, stagger: 0.1 }, '<')
        tl.to(q('[data-breach]'), { opacity: 0, duration: 0.3 }, '<')
        tl.to(q('[data-safe-msg]'), { opacity: 1, y: 0, duration: 0.5 }, '<')
        return () => tl.scrollTrigger?.kill()
      })
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(q('.ap-safe, .ap-cut, [data-safe-msg]'), { opacity: 1, y: 0 })
      })
      return () => mm.revert()
    },
  )

  return (
    <section ref={root} aria-labelledby="attack-title" className="relative overflow-hidden py-20 md:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">Anatomy of a breach</Eyebrow>
          <h2 id="attack-title" className="mt-4 text-3xl font-bold md:text-5xl">
            One click is all it takes. Unless the chain is broken.
          </h2>
          <p className="mt-5 text-lg text-text-1">
            Real breaches are chains, not single bugs. We test every link, then help you break the chain at more than one place.
          </p>
        </div>

        <div data-graph className="relative mx-auto mt-14 max-w-5xl">
          <div className="hidden md:block"><Graph vertical={false} /></div>
          <div className="mx-auto max-w-sm md:hidden"><Graph vertical /></div>

          <div className="pointer-events-none absolute inset-x-0 -top-2 flex justify-center">
            <span data-breach className="rounded-full border border-red-500/50 bg-red-500/15 px-4 py-1.5 font-mono text-xs tracking-widest text-red-400 uppercase opacity-0">
              ● Data exfiltrated
            </span>
          </div>
        </div>

        <div data-safe-msg className="mx-auto mt-10 max-w-5xl translate-y-4 rounded-2xl border border-success/30 bg-success/[0.06] p-6 opacity-0 md:p-8">
          <p className="font-display text-xl font-semibold text-text-0 md:text-2xl">
            Zenforce breaks the chain <span className="text-success">at every link</span>
          </p>
          <ol className="mt-5 grid gap-3 text-sm text-text-1 sm:grid-cols-2 lg:grid-cols-5">
            {fixes.map((f, i) => (
              <li key={f} className="flex gap-2">
                <span className="font-mono text-xs text-success">0{i + 1}</span>
                {f}
              </li>
            ))}
          </ol>
        </div>

        <ol className="mx-auto mt-10 hidden max-w-5xl grid-cols-5 gap-6 text-sm text-text-1 md:grid">
          {nodes.map((n) => (
            <li key={n.label}>{n.body}</li>
          ))}
        </ol>
      </div>
    </section>
  )
}
