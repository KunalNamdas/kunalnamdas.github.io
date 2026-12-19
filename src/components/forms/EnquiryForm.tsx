'use client'

import { useRef, useState, type FormEvent } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import type { enquiryTopics } from '@/lib/lead-options'
import { track } from '@/lib/analytics'
import { Button } from '@/components/ui/Button'
import { Field, Input, Textarea } from '@/components/ui/Input'
import { Turnstile, turnstileOn } from './Turnstile'
import { Honeypot, postLead, SubmitAlert, thankYouUrl, type SubmitStatus } from './submit'

type Topic = (typeof enquiryTopics)[number]
type Values = { name: string; email: string; company: string; message: string }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Short enquiry form (partners, general questions). Validated again on the server. */
export function EnquiryForm({ topic, idPrefix = 'enq', messageLabel = 'How can we help?', cta = 'Send' }: { topic: Topic; idPrefix?: string; messageLabel?: string; cta?: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const [v, setV] = useState<Values>({ name: '', email: '', company: '', message: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const [started, setStarted] = useState(false)
  const honeypot = useRef<HTMLInputElement>(null)
  const p = idPrefix

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (v.name.trim().length < 2) errs.name = 'Please enter your name.'
    if (!emailRe.test(v.email.trim())) errs.email = 'Please enter a valid work email.'
    if (v.message.trim().length < 10) errs.message = 'Please add a few words about what you need.'
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) return document.getElementById(`${p}-${first}`)?.focus()
    if (turnstileOn && !token) return setStatus('captcha')
    setStatus('sending')
    const r = await postLead({ form: 'enquiry', topic, ...v, page: pathname, website: honeypot.current?.value ?? '', turnstileToken: token || undefined })
    if (r === 'ok') {
      track('form_submit', { form: 'enquiry', topic })
      router.push(thankYouUrl('enquiry', { topic }))
      return
    }
    track('form_error', { form: 'enquiry', error: r })
    setStatus(r)
    setResetKey((k) => k + 1)
  }

  const set = (k: keyof Values) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }))
  const err = (k: keyof Values) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${p}-${k}-error` } : {})

  return (
    <form
      onSubmit={submit}
      noValidate
      className="relative grid gap-4"
      aria-label={`${topic} enquiry`}
      onFocus={() => {
        if (!started) {
          setStarted(true)
          track('form_start', { form: 'enquiry', topic })
        }
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${p}-name`} label="Name" required error={errors.name}>
          <Input id={`${p}-name`} autoComplete="name" value={v.name} onChange={set('name')} {...err('name')} />
        </Field>
        <Field id={`${p}-email`} label="Work email" required error={errors.email}>
          <Input id={`${p}-email`} type="email" inputMode="email" autoComplete="email" value={v.email} onChange={set('email')} {...err('email')} />
        </Field>
      </div>
      <Field id={`${p}-company`} label="Company">
        <Input id={`${p}-company`} autoComplete="organization" value={v.company} onChange={set('company')} />
      </Field>
      <Field id={`${p}-message`} label={messageLabel} required error={errors.message}>
        <Textarea id={`${p}-message`} rows={4} maxLength={3000} value={v.message} onChange={set('message')} {...err('message')} />
      </Field>
      <Honeypot id={`${p}-website`} inputRef={honeypot} />
      <Turnstile onToken={setToken} action="enquiry" resetKey={resetKey} />
      <Button type="submit" size="lg" arrow disabled={status === 'sending'} className="w-full sm:w-auto">
        {status === 'sending' ? 'Sending…' : cta}
      </Button>
      <SubmitAlert status={status} />
      <p className="text-xs text-text-2">
        We use these details only to reply. See our{' '}
        <a href="/privacy" className="underline underline-offset-2 hover:text-text-0">privacy policy</a>.
      </p>
    </form>
  )
}
