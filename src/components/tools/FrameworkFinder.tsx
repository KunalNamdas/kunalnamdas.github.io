'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from '@/components/ui/SiteLink'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { track } from '@/lib/analytics'
import { cn } from '@/lib/utils'
import { emptyAnswers, isAnswered, questions, recommend, type Answers, type Level } from '@/lib/framework-finder'

const levelStyle: Record<Level, string> = {
  'Likely required': 'border-red-500/50 bg-red-500/10 text-red-400',
  'Expected by customers': 'border-warning/40 bg-warning/10 text-warning',
  'Worth considering': 'border-line-strong bg-bg-2 text-text-1',
}

/**
 * Framework Finder (spec 7.4): six questions → recommended frameworks with a
 * reason for each, plus a book-a-call CTA. Native radio/checkbox inputs keep
 * it keyboard and screen-reader friendly; rules live in lib/framework-finder.
 */
export function FrameworkFinder({ headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' }) {
  const uid = useId()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>(emptyAnswers)
  const [done, setDone] = useState(false)
  const resultRef = useRef<HTMLHeadingElement>(null)
  const legendRef = useRef<HTMLLegendElement>(null)
  const touched = useRef(false)
  const q = questions[step]!
  const H = headingLevel

  useEffect(() => {
    if (!touched.current) return
    if (done) resultRef.current?.focus()
    else legendRef.current?.focus()
  }, [step, done])

  const choose = (value: string) => {
    setAnswers((prev) => {
      if (q.multi) {
        const cur = prev[q.id] as string[]
        const next = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]
        return { ...prev, [q.id]: next }
      }
      return { ...prev, [q.id]: value }
    })
  }

  const go = (to: number) => {
    touched.current = true
    if (to >= questions.length) setDone(true)
    else setStep(Math.max(0, to))
  }

  const reset = () => {
    touched.current = true
    setAnswers(emptyAnswers)
    setDone(false)
    setStep(0)
  }

  if (done) {
    const recs = recommend(answers)
    const names = recs.map((r) => r.name).join(', ')
    const contact = `/contact?service=${encodeURIComponent('Compliance readiness (ISO 27001 / SOC 2 / DPDP…)')}&framework=${encodeURIComponent(names)}`
    return (
      <div className="rounded-2xl border border-line bg-bg-1 p-5 sm:p-8" aria-live="polite">
        <p className="font-mono text-xs tracking-[0.18em] text-red-400 uppercase">Your shortlist</p>
        <H ref={resultRef} tabIndex={-1} className="mt-3 text-2xl font-semibold tracking-tight outline-none sm:text-3xl">
          {recs.length} frameworks to look at, in priority order
        </H>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-1">
          This is guidance from your answers, not legal advice. On a 30-minute call we confirm what actually applies and what you can do first.
        </p>
        <ol className="mt-8 grid gap-3 md:grid-cols-2">
          {recs.map((r, i) => (
            <li key={r.id} className="flex flex-col rounded-xl border border-line bg-bg-0 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-text-2">{String(i + 1).padStart(2, '0')}</span>
                <span className={cn('rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem] tracking-wider uppercase', levelStyle[r.level])}>{r.level}</span>
              </div>
              <p className="mt-3 text-base font-semibold text-text-0">{r.name}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-1">{r.reason}</p>
              <Link href={r.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-red-400 hover:text-red-500">
                {r.name.startsWith('AI') ? 'See AI governance' : `Read the ${r.name.split(' (')[0]} guide`}
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <Button href={contact} size="lg" arrow className="w-full sm:w-auto" data-event="cta_click" onClick={() => track('cta_click', { location: 'framework_finder', count: recs.length })}>
            Book a 30-minute call
          </Button>
          <Button type="button" variant="ghost" size="lg" className="w-full sm:w-auto" onClick={reset}>
            Start again
          </Button>
        </div>
      </div>
    )
  }

  const answered = isAnswered(q, answers)
  const selected: string | readonly string[] | undefined = answers[q.id]
  const isOn = (v: string) => (Array.isArray(selected) ? (selected as readonly string[]).includes(v) : selected === v)

  return (
    <form
      className="rounded-2xl border border-line bg-bg-1 p-5 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault()
        if (answered) go(step + 1)
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-xs tracking-[0.18em] text-text-2 uppercase">
          Question {step + 1} of {questions.length}
        </p>
        <div
          className="h-1.5 w-32 overflow-hidden rounded-full bg-bg-3 sm:w-48"
          role="progressbar"
          aria-label="Progress"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={step}
        >
          <div className="h-full rounded-full bg-red-500 transition-[width] duration-300" style={{ width: `${(step / questions.length) * 100}%` }} />
        </div>
      </div>
      <fieldset className="mt-6">
        <legend ref={legendRef} tabIndex={-1} className="text-xl font-semibold tracking-tight text-text-0 outline-none sm:text-2xl">
          {q.title}
        </legend>
        <p className="mt-2 text-sm text-text-1">{q.help}</p>
        <div className={cn('mt-6 grid gap-2.5', q.options.length > 5 ? 'sm:grid-cols-2' : 'sm:grid-cols-1')}>
          {q.options.map((o) => {
            const id = `${uid}-${q.id}-${o.value}`
            const on = isOn(o.value)
            return (
              <label
                key={o.value}
                htmlFor={id}
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red-400',
                  on ? 'border-red-500 bg-red-500/10' : 'border-line bg-bg-0 hover:border-red-400/50',
                )}
              >
                <input
                  id={id}
                  type={q.multi ? 'checkbox' : 'radio'}
                  name={`${uid}-${q.id}`}
                  value={o.value}
                  checked={on}
                  onChange={() => choose(o.value)}
                  className="mt-1 h-4 w-4 shrink-0 accent-red-500"
                />
                <span>
                  <span className="block text-sm font-medium text-text-0">{o.label}</span>
                  {o.hint && <span className="mt-0.5 block text-xs text-text-2">{o.hint}</span>}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>
      <div className="mt-8 flex items-center justify-between gap-3">
        <Button type="button" variant="ghost" onClick={() => go(step - 1)} disabled={step === 0} className={cn(step === 0 && 'invisible')}>
          Back
        </Button>
        <Button type="submit" disabled={!answered} arrow>
          {step === questions.length - 1 ? 'See my frameworks' : 'Next'}
        </Button>
      </div>
    </form>
  )
}
