'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { usePathname } from 'next/navigation'
import { downloads, type DownloadId } from '@/lib/downloads'
import { site } from '@/config/site'
import { track } from '@/lib/analytics'
import { Button } from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import { Turnstile, turnstileOn } from './Turnstile'

type Status = 'idle' | 'sending' | 'done' | 'error' | 'rate_limited' | 'unavailable' | 'captcha'
type Values = { name: string; email: string; company: string }
type Errors = Partial<Record<keyof Values, string>>

const STORE = 'zf-download-contact'
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid work email.'
  if (v.company.trim().length < 2) e.company = 'Please enter your company.'
  return e
}

/**
 * Gated download form (name, work email, company). On success the PDF comes
 * back in the response and is saved through an object URL. Details are
 * remembered in this browser only, so a second download is one click.
 */
export function GatedDownload({ asset, idPrefix, cta = 'Download the PDF', compact, className }: { asset: DownloadId; idPrefix?: string; cta?: string; compact?: boolean; className?: string }) {
  const pathname = usePathname()
  const p = idPrefix ?? `dl-${asset}`
  const [values, setValues] = useState<Values>({ name: '', email: '', company: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [started, setStarted] = useState(false)
  const [url, setUrl] = useState<string | null>(null)
  const honeypot = useRef<HTMLInputElement>(null)
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const file = downloads[asset].file

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? 'null') as Values | null
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from localStorage after hydration
      if (saved?.email) setValues(saved)
    } catch {}
  }, [])
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url])

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`${p}-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    if (turnstileOn && !token) return setStatus('captcha')
    setStatus('sending')
    try {
      const res = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, asset, page: pathname, website: honeypot.current?.value ?? '', turnstileToken: token || undefined }),
      })
      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as { error?: string }
        setStatus(j.error === 'rate_limited' ? 'rate_limited' : j.error === 'unavailable' ? 'unavailable' : j.error === 'captcha' ? 'captcha' : 'error')
        setResetKey((k) => k + 1)
        return
      }
      const blob = await res.blob()
      const objectUrl = URL.createObjectURL(blob)
      setUrl(objectUrl)
      const a = document.createElement('a')
      a.href = objectUrl
      a.download = file
      document.body.appendChild(a)
      a.click()
      a.remove()
      try {
        localStorage.setItem(STORE, JSON.stringify(values))
      } catch {}
      setStatus('done')
      track('report_download', { asset })
      track('form_submit', { form: 'gated_download', asset })
      track('generate_lead', { form: 'gated_download', asset })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className={cn('rounded-2xl border border-success/40 bg-success/10 p-6', className)}>
        <Icon name="check" className="h-7 w-7 text-success" />
        <p className="mt-3 font-display text-xl font-semibold text-text-0">Your download has started.</p>
        <p className="mt-1 text-sm text-text-1">
          If it didn’t,{' '}
          <a href={url ?? '#'} download={file} className="text-red-400 underline underline-offset-2">
            save the PDF here
          </a>
          . Want one for your own systems? Reply to our email or book a free scoping call.
        </p>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocus={() => {
        if (!started) {
          setStarted(true)
          track('form_start', { form: 'gated_download', asset })
        }
      }}
      aria-label={`Download: ${downloads[asset].title}`}
      className={cn('relative grid gap-4', className)}
    >
      <div className={cn('grid gap-4', !compact && 'sm:grid-cols-2')}>
        <Field id={`${p}-name`} label="Name" required error={errors.name}>
          <Input id={`${p}-name`} autoComplete="name" value={values.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${p}-name-error` : undefined} />
        </Field>
        <Field id={`${p}-email`} label="Work email" required error={errors.email}>
          <Input id={`${p}-email`} type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${p}-email-error` : undefined} />
        </Field>
      </div>
      <Field id={`${p}-company`} label="Company" required error={errors.company}>
        <Input id={`${p}-company`} autoComplete="organization" value={values.company} onChange={set('company')} aria-invalid={!!errors.company} aria-describedby={errors.company ? `${p}-company-error` : undefined} />
      </Field>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${p}-website`}>Website</label>
        <input id={`${p}-website`} ref={honeypot} tabIndex={-1} autoComplete="off" />
      </div>
      <Turnstile onToken={setToken} action="download" resetKey={resetKey} />
      <Button type="submit" size="lg" disabled={status === 'sending'} className="w-full">
        <Icon name="doc" className="h-4 w-4" />
        {status === 'sending' ? 'Preparing your PDF…' : cta}
      </Button>
      {status === 'error' && (
        <p role="alert" className="text-sm text-red-400">
          Something went wrong. Please try again or email <a href={`mailto:${site.email.sales}`} className="underline">{site.email.sales}</a>.
        </p>
      )}
      {status === 'captcha' && <p role="alert" className="text-sm text-warning">Please complete the security check above and try again.</p>}
      {status === 'rate_limited' && <p role="alert" className="text-sm text-warning">Too many downloads from your network. Please try again in a few minutes.</p>}
      {status === 'unavailable' && (
        <p role="alert" className="text-sm text-warning">
          This file is being regenerated. Please try again shortly or email <a href={`mailto:${site.email.sales}`} className="underline">{site.email.sales}</a>.
        </p>
      )}
      <p className="text-xs text-text-2">
        We use these details to send the file and may follow up once about your security needs. No spam. See our{' '}
        <a href="/privacy" className="underline underline-offset-2">privacy notice</a>.
      </p>
    </form>
  )
}
