'use client'

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { assetTypes, complianceOptions, environmentOptions, estimate, roleOptions, summarise, timelineOptions, type Answers, type AssetType } from '@/lib/vapt-estimator'
import type { serviceOptions } from '@/lib/lead-options'
import { site } from '@/config/site'
import { track } from '@/lib/analytics'
import { Button } from '@/components/ui/Button'
import { Field, Input, Textarea } from '@/components/ui/Input'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import { Turnstile, turnstileOn } from '@/components/forms/Turnstile'
import { Honeypot, postLead, SubmitAlert } from '@/components/forms/submit'

const steps = ['Assets', 'Size', 'User roles', 'Environment', 'Compliance', 'Timeline'] as const

function Option({ selected, onClick, title, hint, multi, children }: { selected: boolean; onClick: () => void; title: string; hint?: string; multi?: boolean; children?: ReactNode }) {
  return (
    <button
      type="button"
      role={multi ? 'checkbox' : 'radio'}
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        'flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors',
        selected ? 'border-red-500 bg-red-500/10' : 'border-line bg-bg-1 hover:border-line-strong',
      )}
    >
      <span aria-hidden className={cn('mt-0.5 grid h-5 w-5 shrink-0 place-items-center border', multi ? 'rounded-md' : 'rounded-full', selected ? 'border-red-500 bg-red-500 text-white' : 'border-line-strong')}>
        {selected && <Icon name="check" className="h-3 w-3" />}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-text-0">{title}</span>
        {hint && <span className="mt-0.5 block text-xs text-text-2">{hint}</span>}
        {children}
      </span>
    </button>
  )
}

const assetService: Record<AssetType, (typeof serviceOptions)[number]> = {
  web: 'Web application pentest',
  api: 'API pentest',
  mobile: 'Mobile app pentest',
  external: 'Network pentest',
  internal: 'Network pentest',
  cloud: 'Cloud pentest',
  llm: 'AI / LLM security testing',
}

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'not_configured' | 'rate_limited' | 'captcha'

/** Six-step VAPT effort estimator ending in a quote request. Runs entirely in the browser until submit. */
export function VaptEstimator() {
  const pathname = usePathname()
  const [step, setStep] = useState(0)
  const [a, setA] = useState<Answers>({ assets: [], sizes: {} })
  const [started, setStarted] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)
  const result = useMemo(() => estimate(a), [a])
  const done = step >= steps.length

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [step])

  const touch = () => {
    if (!started) {
      setStarted(true)
      track('form_start', { form: 'vapt_estimator' })
    }
  }
  const set = (patch: Partial<Answers>) => {
    touch()
    setA((x) => ({ ...x, ...patch }))
  }
  const toggleAsset = (id: AssetType) => set({ assets: a.assets.includes(id) ? a.assets.filter((x) => x !== id) : [...a.assets, id] })

  const canNext = [a.assets.length > 0, true, a.roles !== undefined, a.environment !== undefined, a.compliance !== undefined, a.timeline !== undefined][step] ?? true

  // Quote form
  const [form, setForm] = useState({ name: '', email: '', notes: '' })
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [status, setStatus] = useState<Status>('idle')
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const honeypot = useRef<HTMLInputElement>(null)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errs.email = 'Please enter a valid work email.'
    setErrors(errs)
    if (Object.keys(errs).length || !result) return
    if (turnstileOn && !token) return setStatus('captcha')
    setStatus('sending')
    const services = [...new Set(a.assets.map((x) => assetService[x]))]
    const service = services.length === 1 ? services[0]! : 'VAPT (multiple assets)'
    const r = await postLead({
      form: 'estimator',
      name: form.name,
      email: form.email,
      service,
      message: `${summarise(a, result)}${form.notes.trim() ? `\nNotes: ${form.notes.trim()}` : ''}`.slice(0, 2000),
      page: pathname,
      website: honeypot.current?.value ?? '',
      turnstileToken: token || undefined,
    })
    if (r === 'ok') {
      setStatus('sent')
      track('form_submit', { form: 'vapt_estimator', service })
      track('generate_lead', { form: 'vapt_estimator', service })
      return
    }
    track('form_error', { form: 'vapt_estimator', error: r })
    setStatus(r)
    setResetKey((k) => k + 1)
  }

  return (
    <div className="rounded-2xl border border-line bg-bg-0 p-5 md:p-8">
      {/* Progress */}
      <ol className="flex gap-1.5" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className="flex-1">
            <span className={cn('block h-1 rounded-full transition-colors', i < step || done ? 'bg-red-500' : i === step ? 'bg-red-500/50' : 'bg-bg-2')} />
            <span className={cn('mt-2 hidden font-mono text-[0.6rem] tracking-wide uppercase md:block', i === step && !done ? 'text-text-0' : 'text-text-2')}>
              {s}
              {i === step && !done && <span className="sr-only"> (current step)</span>}
            </span>
          </li>
        ))}
      </ol>

      {!done && (
        <div className="mt-8">
          <p className="font-mono text-xs text-text-2">
            Step {step + 1} of {steps.length}
          </p>
          <h3 ref={headingRef} tabIndex={-1} className="mt-1 text-xl font-semibold text-text-0 outline-none md:text-2xl">
            {
              [
                'What do you want tested?',
                'How big is each one?',
                'How many user roles do your apps have?',
                'Which environment can we test?',
                'Is a compliance framework driving this test?',
                'When do you need the report?',
              ][step]
            }
          </h3>

          <div className="mt-6">
            {step === 0 && (
              <div role="group" aria-label="Asset types" className="grid gap-3 sm:grid-cols-2">
                {assetTypes.map((t) => (
                  <Option key={t.id} multi selected={a.assets.includes(t.id)} onClick={() => toggleAsset(t.id)} title={t.label} hint={t.hint} />
                ))}
              </div>
            )}
            {step === 1 && (
              <div className="grid gap-6">
                {a.assets.map((id) => {
                  const t = assetTypes.find((x) => x.id === id)!
                  return (
                    <fieldset key={id}>
                      <legend className="text-sm font-medium text-text-0">
                        {t.label}: <span className="text-text-1">{t.unit}</span>
                      </legend>
                      <div role="radiogroup" aria-label={t.unit} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {t.sizes.map((s, i) => (
                          <Option key={s.label} selected={(a.sizes[id] ?? 0) === i} onClick={() => set({ sizes: { ...a.sizes, [id]: i } })} title={s.label} />
                        ))}
                      </div>
                    </fieldset>
                  )
                })}
              </div>
            )}
            {step === 2 && (
              <div role="radiogroup" aria-label="User roles" className="grid gap-3 sm:grid-cols-2">
                {roleOptions.map((o, i) => (
                  <Option key={o.label} selected={a.roles === i} onClick={() => set({ roles: i })} title={o.label} hint={o.hint} />
                ))}
              </div>
            )}
            {step === 3 && (
              <div role="radiogroup" aria-label="Environment" className="grid gap-3 sm:grid-cols-3">
                {environmentOptions.map((o, i) => (
                  <Option key={o.label} selected={a.environment === i} onClick={() => set({ environment: i })} title={o.label} hint={o.hint} />
                ))}
              </div>
            )}
            {step === 4 && (
              <div role="radiogroup" aria-label="Compliance driver" className="grid gap-3 sm:grid-cols-2">
                {complianceOptions.map((o, i) => (
                  <Option key={o.label} selected={a.compliance === i} onClick={() => set({ compliance: i })} title={o.label} />
                ))}
              </div>
            )}
            {step === 5 && (
              <div role="radiogroup" aria-label="Timeline" className="grid gap-3 sm:grid-cols-3">
                {timelineOptions.map((o, i) => (
                  <Option key={o.label} selected={a.timeline === i} onClick={() => set({ timeline: i })} title={o.label} hint={o.hint} />
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <Button type="button" variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              Back
            </Button>
            <Button
              type="button"
              arrow
              disabled={!canNext}
              onClick={() => {
                if (step === steps.length - 1) track('cta_click', { cta: 'vapt_estimate_shown' })
                setStep((s) => s + 1)
              }}
            >
              {step === steps.length - 1 ? 'See my estimate' : 'Next'}
            </Button>
          </div>
          {!canNext && <p className="mt-3 text-right text-xs text-text-2">Choose an option to continue.</p>}
        </div>
      )}

      {done && result && (
        <div className="mt-8">
          <h3 ref={headingRef} tabIndex={-1} className="text-xl font-semibold text-text-0 outline-none md:text-2xl">
            Your estimated effort
          </h3>
          <div aria-live="polite" className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-red-500/40 bg-red-500/[0.08] p-5">
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-text-2 uppercase">Testing</p>
              <p className="mt-1 font-display text-3xl font-bold text-text-0">
                {result.testing[0]}–{result.testing[1]}
                <span className="ml-1.5 text-base font-medium text-text-1">days</span>
              </p>
              <p className="mt-1 text-xs text-text-2">+ {result.reporting} day{result.reporting === 1 ? '' : 's'} reporting</p>
            </div>
            <div className="rounded-2xl border border-line bg-bg-1 p-5">
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-text-2 uppercase">Calendar time</p>
              <p className="mt-1 font-display text-3xl font-bold text-text-0">
                {result.calendarWeeks[0] === result.calendarWeeks[1] ? result.calendarWeeks[0] : `${result.calendarWeeks[0]}–${result.calendarWeeks[1]}`}
                <span className="ml-1.5 text-base font-medium text-text-1">week{result.calendarWeeks[1] === 1 ? '' : 's'}</span>
              </p>
              <p className="mt-1 text-xs text-text-2">
                {result.testers} tester{result.testers === 1 ? '' : 's'} in parallel
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-bg-1 p-5">
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-text-2 uppercase">Retest</p>
              <p className="mt-1 font-display text-3xl font-bold text-text-0">
                {result.retest[0]}–{result.retest[1]}
                <span className="ml-1.5 text-base font-medium text-text-1">days</span>
              </p>
              <p className="mt-1 text-xs text-text-2">After your fixes</p>
            </div>
          </div>
          <details className="mt-4 rounded-xl border border-line p-4 text-sm">
            <summary className="cursor-pointer text-text-1">How we got this</summary>
            <ul className="mt-3 space-y-1.5 text-text-1">
              {result.breakdown.map((b) => (
                <li key={b.label} className="flex justify-between gap-4">
                  <span>{b.label}</span>
                  <span className="font-mono text-text-0">{b.days} d</span>
                </li>
              ))}
              <li className="flex justify-between gap-4 border-t border-line pt-1.5 text-text-2">
                <span>Range applied</span>
                <span className="font-mono">−15% / +15%</span>
              </li>
            </ul>
            <p className="mt-3 text-xs text-text-2">Includes user-role and environment adjustments. This is effort, not a price: the exact scope, and therefore the quote, is confirmed after a short scoping call.</p>
          </details>
          <button type="button" onClick={() => setStep(0)} className="mt-3 text-sm text-red-400 underline-offset-4 hover:underline">
            Change my answers
          </button>

          <div className="mt-8 rounded-2xl border border-line bg-bg-1 p-5 md:p-6">
            {status === 'sent' ? (
              <div role="status">
                <Icon name="check" className="h-7 w-7 text-success" />
                <p className="mt-3 font-display text-xl font-semibold text-text-0">Thanks, we’ve got your scope.</p>
                <p className="mt-1 text-sm text-text-1">A security engineer will reply with questions or a fixed quote, usually within {site.promises.replyWithinBusinessHours} business hours.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-4" aria-label="Get an exact quote">
                <p className="font-display text-lg font-semibold text-text-0">Get an exact quote in 24 hours</p>
                <p className="-mt-2 text-sm text-text-1">We’ll send your answers with the request, so you don’t have to repeat them.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="est-name" label="Name" required error={errors.name}>
                    <Input id="est-name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'est-name-error' : undefined} />
                  </Field>
                  <Field id="est-email" label="Work email" required error={errors.email}>
                    <Input id="est-email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'est-email-error' : undefined} />
                  </Field>
                </div>
                <Field id="est-notes" label="Anything else we should know?" hint="Optional: tech stack, deadlines, previous tests.">
                  <Textarea id="est-notes" value={form.notes} maxLength={600} onChange={(e) => setForm({ ...form, notes: e.target.value })} aria-describedby="est-notes-hint" />
                </Field>
                <Honeypot id="est-website" inputRef={honeypot} />
                <Turnstile onToken={setToken} action="estimator" resetKey={resetKey} />
                <Button type="submit" size="lg" arrow disabled={status === 'sending'} className="w-full sm:w-auto">
                  {status === 'sending' ? 'Sending…' : 'Get exact quote in 24 hours'}
                </Button>
                <SubmitAlert status={status} />
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
