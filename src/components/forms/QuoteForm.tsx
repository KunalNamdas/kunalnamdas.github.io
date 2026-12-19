'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { countries, drivers, environments, scopeSizes, serviceOptions, timelines } from '@/lib/lead-options'
import { track } from '@/lib/analytics'
import { Button } from '@/components/ui/Button'
import { Checkbox, Field, Input, Select, Textarea } from '@/components/ui/Input'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import { Turnstile, turnstileOn } from './Turnstile'
import { Honeypot, postLead, SubmitAlert, thankYouUrl, TrustLine, type SubmitStatus } from './submit'

type Service = (typeof serviceOptions)[number]
type Driver = (typeof drivers)[number]

type Values = {
  services: Service[]
  scopeSize: string
  environment: string
  drivers: Driver[]
  scopeNotes: string
  timeline: string
  deadline: string
  name: string
  email: string
  company: string
  role: string
  phone: string
  country: string
  message: string
  consent: boolean
}
type Errors = Partial<Record<keyof Values, string>>

const steps = ['Service', 'Scope', 'Timeline', 'Contact'] as const
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phoneRe = /^\+?[\d\s()-]{7,20}$/
const DRAFT = 'zf-quote-draft'

const empty: Values = {
  services: [],
  scopeSize: '',
  environment: '',
  drivers: [],
  scopeNotes: '',
  timeline: '',
  deadline: '',
  name: '',
  email: '',
  company: '',
  role: '',
  phone: '',
  country: '',
  message: '',
  consent: false,
}

/** Mirrors quoteLeadSchema step by step; the server validates again with zod. */
function validate(step: number, v: Values): Errors {
  const e: Errors = {}
  if (step === 0 && !v.services.length) e.services = 'Choose at least one service.'
  if (step === 1) {
    if (!v.scopeSize) e.scopeSize = 'Please choose an approximate size.'
    if (!v.environment) e.environment = 'Please choose an environment.'
  }
  if (step === 2 && !v.timeline) e.timeline = 'Please choose a timeline.'
  if (step === 3) {
    if (v.name.trim().length < 2) e.name = 'Please enter your name.'
    if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid work email.'
    if (v.company.trim().length < 2) e.company = 'Please enter your company.'
    if (v.phone.trim() && !phoneRe.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.'
    if (!v.country) e.country = 'Please choose a country.'
    if (!v.consent) e.consent = 'Please accept the privacy policy so we can reply.'
  }
  return e
}

/** Pill-style checkbox or radio inside a fieldset (keyboard and screen-reader friendly). */
function Choice({ type, name, label, checked, onChange }: { type: 'checkbox' | 'radio'; name: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red-400',
        checked ? 'border-red-500/70 bg-red-500/10 text-text-0' : 'border-line bg-bg-1 text-text-1 hover:border-line-strong',
      )}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span className={cn('grid h-5 w-5 shrink-0 place-items-center border', type === 'radio' ? 'rounded-full' : 'rounded-md', checked ? 'border-red-500 bg-red-500 text-white' : 'border-line-strong')}>
        {checked && (type === 'radio' ? <span className="h-2 w-2 rounded-full bg-white" /> : <Icon name="check" className="h-3.5 w-3.5" />)}
      </span>
      <span className="min-w-0">{label}</span>
    </label>
  )
}

function Group({ legend, hint, error, id, children, cols = 2 }: { legend: string; hint?: string; error?: string; id: string; children: ReactNode; cols?: 1 | 2 }) {
  return (
    <fieldset aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} aria-invalid={!!error || undefined}>
      <legend className="text-sm font-medium text-text-0">{legend}</legend>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-text-2">
          {hint}
        </p>
      )}
      <div className={cn('mt-3 grid gap-2.5', cols === 2 && 'sm:grid-cols-2')}>{children}</div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </fieldset>
  )
}

/**
 * Multi-step quote form (spec 7.9 / 12): service → scope → timeline → contact,
 * with a progress bar. Answers survive a reload (session storage), the first
 * step can be prefilled with ?service=…, and success goes to /thank-you.
 */
export function QuoteForm() {
  const pathname = usePathname()
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [v, setV] = useState<Values>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const started = useRef(false)
  const honeypot = useRef<HTMLInputElement>(null)
  const top = useRef<HTMLDivElement>(null)
  const model = useRef<string | null>(null)

  // Restore a draft, then apply ?service= / ?model= from service and pricing pages.
  useEffect(() => {
    let next = empty
    try {
      const raw = sessionStorage.getItem(DRAFT)
      if (raw) next = { ...empty, ...(JSON.parse(raw) as Partial<Values>), consent: false }
    } catch {}
    const q = new URLSearchParams(location.search)
    const s = q.get('service')
    if (s && (serviceOptions as readonly string[]).includes(s) && !next.services.includes(s as Service)) next = { ...next, services: [...next.services, s as Service] }
    model.current = q.get('model')
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from sessionStorage / URL after hydration
    setV(next)
  }, [])

  useEffect(() => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- consent is deliberately not persisted in the draft
      const { consent: _c, ...draft } = v
      sessionStorage.setItem(DRAFT, JSON.stringify(draft))
    } catch {}
  }, [v])

  const set = <K extends keyof Values>(k: K, value: Values[K]) => {
    setV((s) => ({ ...s, [k]: value }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const toggle = <K extends 'services' | 'drivers'>(k: K, item: Values[K][number]) =>
    set(k, ((v[k] as string[]).includes(item) ? (v[k] as string[]).filter((x) => x !== item) : [...(v[k] as string[]), item]) as Values[K])

  const begin = () => {
    if (started.current) return
    started.current = true
    track('form_start', { form: 'quote' })
  }

  const go = (to: number) => {
    setStep(to)
    setErrors({})
    requestAnimationFrame(() => {
      top.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
      top.current?.focus({ preventScroll: true })
    })
  }

  const next = () => {
    const e = validate(step, v)
    setErrors(e)
    if (Object.keys(e).length) return
    track('form_step', { form: 'quote', step: step + 1, step_name: steps[step] })
    go(step + 1)
  }

  const submit = async () => {
    const e = validate(3, v)
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(`q-${Object.keys(e)[0]}`)?.focus()
      return
    }
    if (turnstileOn && !token) return setStatus('captcha')
    setStatus('sending')
    const message = [model.current ? `Engagement model of interest: ${model.current}` : '', v.message.trim()].filter(Boolean).join('\n')
    const r = await postLead({
      form: 'quote',
      ...v,
      scopeNotes: v.scopeNotes.trim() || undefined,
      deadline: v.deadline || undefined,
      role: v.role.trim() || undefined,
      phone: v.phone.trim() || undefined,
      message: message || undefined,
      page: pathname,
      website: honeypot.current?.value ?? '',
      turnstileToken: token || undefined,
    })
    if (r === 'ok') {
      track('form_submit', { form: 'quote', services: v.services.join(', '), timeline: v.timeline })
      try {
        sessionStorage.removeItem(DRAFT)
      } catch {}
      router.push(thankYouUrl('quote', { service: v.services[0] ?? '' }))
      return
    }
    track('form_error', { form: 'quote', error: r })
    setStatus(r)
    setResetKey((k) => k + 1)
  }

  const err = (k: keyof Values) => (errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `q-${k}-error` } : {})

  return (
    <div onFocusCapture={begin} className="relative">
      <div ref={top} tabIndex={-1} className="scroll-mt-32 outline-none" aria-live="polite">
        <ol className="flex gap-1.5" aria-label="Progress">
          {steps.map((s, i) => (
            <li key={s} className="flex-1">
              <span className={cn('block h-1 rounded-full transition-colors duration-500', i < step ? 'bg-red-500' : i === step ? 'bg-red-500/60' : 'bg-bg-2')} />
              <span className={cn('mt-2 block font-mono text-[0.6rem] tracking-wide uppercase', i === step ? 'text-text-0' : 'text-text-2')}>
                <span className="hidden sm:inline">{String(i + 1).padStart(2, '0')} · </span>
                {s}
                {i === step && <span className="sr-only"> (step {i + 1} of 4)</span>}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <form
        noValidate
        aria-label="Request a pentest quote"
        onSubmit={(e) => {
          e.preventDefault()
          if (step < 3) next()
          else void submit()
        }}
        className="mt-8 grid gap-7"
      >
        {step === 0 && (
          <Group id="q-services" legend="What do you need tested?" hint="Choose all that apply." error={errors.services}>
            {serviceOptions.map((o) => (
              <Choice key={o} type="checkbox" name="services" label={o} checked={v.services.includes(o)} onChange={() => toggle('services', o)} />
            ))}
          </Group>
        )}

        {step === 1 && (
          <>
            <Group id="q-scopeSize" legend="Roughly how many applications or targets?" error={errors.scopeSize}>
              {scopeSizes.map((o) => (
                <Choice key={o} type="radio" name="scopeSize" label={o} checked={v.scopeSize === o} onChange={() => set('scopeSize', o)} />
              ))}
            </Group>
            <Group id="q-environment" legend="Which environment can we test?" error={errors.environment}>
              {environments.map((o) => (
                <Choice key={o} type="radio" name="environment" label={o} checked={v.environment === o} onChange={() => set('environment', o)} />
              ))}
            </Group>
            <Field id="q-scopeNotes" label="Anything about the scope we should know?" hint="Optional: URLs, tech stack, user roles, cloud provider. Please don’t share credentials here.">
              <Textarea id="q-scopeNotes" rows={3} maxLength={1500} value={v.scopeNotes} onChange={(e) => set('scopeNotes', e.target.value)} aria-describedby="q-scopeNotes-hint" />
            </Field>
          </>
        )}

        {step === 2 && (
          <>
            <Group id="q-timeline" legend="When do you need testing to start?" error={errors.timeline}>
              {timelines.map((o) => (
                <Choice key={o} type="radio" name="timeline" label={o} checked={v.timeline === o} onChange={() => set('timeline', o)} />
              ))}
            </Group>
            <Group id="q-drivers" legend="What’s driving this?" hint="Optional. Helps us shape the report for the people who will read it.">
              {drivers.map((o) => (
                <Choice key={o} type="checkbox" name="drivers" label={o} checked={v.drivers.includes(o)} onChange={() => toggle('drivers', o)} />
              ))}
            </Group>
            <Field id="q-deadline" label="Hard deadline, if any" hint="Optional: an audit date, launch or customer deadline.">
              <Input id="q-deadline" type="date" value={v.deadline} onChange={(e) => set('deadline', e.target.value)} aria-describedby="q-deadline-hint" className="sm:max-w-xs" />
            </Field>
          </>
        )}

        {step === 3 && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="q-name" label="Name" required error={errors.name}>
                <Input id="q-name" autoComplete="name" value={v.name} onChange={(e) => set('name', e.target.value)} {...err('name')} />
              </Field>
              <Field id="q-email" label="Work email" required error={errors.email}>
                <Input id="q-email" type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" value={v.email} onChange={(e) => set('email', e.target.value)} {...err('email')} />
              </Field>
              <Field id="q-company" label="Company" required error={errors.company}>
                <Input id="q-company" autoComplete="organization" value={v.company} onChange={(e) => set('company', e.target.value)} {...err('company')} />
              </Field>
              <Field id="q-role" label="Your role">
                <Input id="q-role" autoComplete="organization-title" placeholder="e.g. CTO, security lead" value={v.role} onChange={(e) => set('role', e.target.value)} />
              </Field>
              <Field id="q-phone" label="Phone or WhatsApp" hint="Optional, if you prefer a call." error={errors.phone}>
                <Input id="q-phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} {...(errors.phone ? err('phone') : { 'aria-describedby': 'q-phone-hint' })} />
              </Field>
              <Field id="q-country" label="Country" required error={errors.country}>
                <Select id="q-country" value={v.country} onChange={(e) => set('country', e.target.value)} {...err('country')}>
                  <option value="" disabled>
                    Choose a country
                  </option>
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
            <Field id="q-message" label="Anything else?">
              <Textarea id="q-message" rows={3} maxLength={2000} value={v.message} onChange={(e) => set('message', e.target.value)} />
            </Field>
            <div>
              <Checkbox
                id="q-consent"
                checked={v.consent}
                onChange={(e) => set('consent', e.target.checked)}
                {...err('consent')}
                label={
                  <>
                    I agree that Zenforce may use these details to reply to my request, as described in the{' '}
                    <a href="/privacy" target="_blank" className="text-red-400 underline underline-offset-2">
                      privacy policy
                    </a>
                    .
                  </>
                }
              />
              {errors.consent && (
                <p id="q-consent-error" role="alert" className="mt-2 text-xs text-red-400">
                  {errors.consent}
                </p>
              )}
            </div>
            <Honeypot id="q-website" inputRef={honeypot} />
            <Turnstile onToken={setToken} action="quote" resetKey={resetKey} />
          </>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button type="button" onClick={() => go(step - 1)} className="inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium text-text-1 hover:text-text-0">
              <Icon name="arrow" className="h-4 w-4 rotate-180" /> Back
            </button>
          ) : (
            <span className="hidden text-xs text-text-2 sm:block">Takes about a minute.</span>
          )}
          <Button type="submit" size="lg" arrow disabled={status === 'sending'} className="w-full sm:w-auto">
            {step < 3 ? `Next: ${steps[step + 1]}` : status === 'sending' ? 'Sending…' : 'Send my quote request'}
          </Button>
        </div>
        <SubmitAlert status={status} />
        <TrustLine />
      </form>
    </div>
  )
}
