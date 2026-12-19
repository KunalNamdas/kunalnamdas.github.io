'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, useInView } from 'motion/react'
import { useReducedMotionSafe } from '@/lib/use-reduced-motion'
import * as m from 'motion/react-m'
import { Badge, SeverityBadge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

const faces = ['Proof', 'Fix', 'Retest'] as const
type Face = (typeof faces)[number]

function Code({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <pre
      className={cn(
        'border-line bg-bg-0 text-text-1 overflow-x-auto rounded-xl border p-4 font-mono text-[0.72rem] leading-6',
        className,
      )}
    >
      {children}
    </pre>
  )
}

function FaceBody({ face }: { face: Face }) {
  if (face === 'Proof')
    return (
      <div className="space-y-3">
        <p className="text-text-1 text-sm">
          Logged in as borrower A (owns loan <span className="text-text-0 font-mono">48107</span>), I changed
          one number in the request:
        </p>
        <Code>
          <span className="text-text-0">
            GET /v2/loans/<span className="rounded bg-red-500/25 px-1 text-[#ff8a8a]">48213</span>/kyc
            HTTP/1.1
          </span>
          {'\n'}Host: api.northwind-pay.example
          {'\n'}Authorization: Bearer eyJhbGciOi…<span className="text-text-2"> (borrower A)</span>
        </Code>
        <Code>
          <span className="text-[#ff8a8a]">HTTP/1.1 200 OK</span>
          {'\n'}
          {'{'} &quot;loan_id&quot;: 48213, &quot;borrower&quot;: &quot;R•••• K••••&quot;,
          {'\n'} &quot;pan&quot;: &quot;ABCDE••••F&quot;, &quot;kyc_doc&quot;:
          &quot;https://…/kyc/48213.pdf&quot; {'}'}
        </Code>
        <p className="text-text-0 text-sm">
          Impact: any logged-in user could download any other borrower’s KYC documents.
        </p>
      </div>
    )
  if (face === 'Fix')
    return (
      <div className="space-y-3">
        <p className="text-text-1 text-sm">
          Enforce ownership on the server for every object lookup, not just authentication:
        </p>
        <Code>
          <span className="text-[#ff8a8a]">- const loan = await Loan.findById(req.params.id)</span>
          {'\n'}
          <span className="text-[#86efac]">+ const loan = await Loan.findOne({'{'}</span>
          {'\n'}
          <span className="text-[#86efac]">+ _id: req.params.id, borrowerId: req.user.id {'}'})</span>
          {'\n'}
          <span className="text-[#86efac]">+ if (!loan) return res.status(404).end()</span>
        </Code>
        <ul className="text-text-1 space-y-1.5 text-sm">
          <li className="flex gap-2">
            <Icon name="check" className="mt-0.5 h-4 w-4 text-red-400" />
            Centralise the check in a shared authorisation policy
          </li>
          <li className="flex gap-2">
            <Icon name="check" className="mt-0.5 h-4 w-4 text-red-400" />
            Add a regression test that requests another user’s object
          </li>
          <li className="flex gap-2">
            <Icon name="check" className="mt-0.5 h-4 w-4 text-red-400" />
            Return 404, not 403, so object IDs can’t be enumerated
          </li>
        </ul>
      </div>
    )
  return (
    <div className="space-y-3">
      <p className="text-text-1 text-sm">Same request, same user, after the fix was deployed:</p>
      <Code>
        <span className="text-text-0">GET /v2/loans/48213/kyc HTTP/1.1</span>
        {'\n'}Authorization: Bearer eyJhbGciOi…<span className="text-text-2"> (borrower A)</span>
      </Code>
      <Code>
        <span className="text-[#86efac]">HTTP/1.1 404 Not Found</span>
      </Code>
      <div className="border-success/40 bg-success/10 flex flex-wrap items-center gap-3 rounded-xl border p-4">
        <Icon name="shield" className="text-success h-6 w-6" />
        <div>
          <p className="text-text-0 font-semibold">Fixed · Retested</p>
          <p className="text-text-1 text-xs">Verified across all 4 user roles · retest letter issued</p>
        </div>
      </div>
    </div>
  )
}

/** Section 8.9: animated finding card that flips Proof → Fix → Retest ✓ (illustrative, fictional data). */
export function FindingShowcase() {
  const [face, setFace] = useState<Face>('Proof')
  const [paused, setPaused] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-20% 0px' })
  const reduced = useReducedMotionSafe()

  useEffect(() => {
    if (!inView || paused || reduced) return
    const t = setTimeout(() => setFace((f) => faces[(faces.indexOf(f) + 1) % faces.length]!), 5200)
    return () => clearTimeout(t)
  }, [face, inView, paused, reduced])

  return (
    <div
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <div
        className="border-line bg-bg-1 mb-4 flex items-center gap-1 rounded-full border p-1"
        role="tablist"
        aria-label="Finding lifecycle"
      >
        {faces.map((f, i) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={face === f}
            onClick={() => setFace(f)}
            className={cn(
              'relative flex-1 rounded-full px-3 py-2 text-sm font-medium transition-colors',
              face === f
                ? f === 'Retest'
                  ? 'bg-success text-bg-0'
                  : 'bg-red-500 text-white'
                : 'text-text-1 hover:text-text-0',
            )}
          >
            {i + 1}. {f} {f === 'Retest' && '✓'}
          </button>
        ))}
      </div>

      <div className="[perspective:1400px]">
        <div className="border-line bg-bg-2 rounded-2xl border shadow-[0_40px_100px_-40px_rgb(225_6_0/0.5)]">
          <div className="border-line flex flex-wrap items-center gap-3 border-b px-5 py-4">
            <span className="text-text-2 font-mono text-xs">KN-DEMO-014</span>
            <SeverityBadge severity="critical" />
            <span className="text-text-0 text-sm font-semibold">
              Broken object-level authorisation (IDOR) in KYC endpoint
            </span>
            <Badge variant={face === 'Retest' ? 'success' : 'red'} className="ml-auto">
              {face === 'Retest' ? 'Closed' : 'Open'}
            </Badge>
          </div>
          <div className="relative min-h-[23rem] overflow-hidden p-5 md:min-h-[21rem]">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={face}
                initial={{ rotateY: -70, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: 70, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'center', backfaceVisibility: 'hidden' }}
                role="tabpanel"
                aria-label={face}
              >
                <FaceBody face={face} />
              </m.div>
            </AnimatePresence>
          </div>
          <div className="border-line text-text-2 flex flex-wrap gap-x-6 gap-y-1 border-t px-5 py-3 font-mono text-[0.65rem]">
            <span className="min-w-0 break-all">
              CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:L/VA:N/SC:N/SI:N/SA:N
            </span>
            <span>OWASP API1:2023</span>
            <span>Illustrative · fictional company</span>
          </div>
        </div>
      </div>
    </div>
  )
}
