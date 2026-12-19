'use client'

import { useState, type FormEvent } from 'react'
import { isEmail, sendLead, serviceOptions, type ServiceId } from '@/lib/forms'
import { mailtoLink, site } from '@/config/site'
import { Field, Honeypot, Input, Select, ServicePicker, Textarea } from './Fields'
import { cn } from '@/lib/utils'

type Errors = Partial<Record<'name' | 'email' | 'services' | 'message', string>>

const timelines = ['As soon as possible', 'Within a month', 'In 1–3 months', 'Just exploring for now']

/**
 * Project enquiry form. Sends straight to Kunal's inbox (see lib/forms.ts);
 * replying to that email answers the visitor.
 */
export function ContactForm({
  defaultServices = [],
  className,
}: {
  defaultServices?: ServiceId[]
  className?: string
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [services, setServices] = useState<ServiceId[]>(defaultServices)
  const [timeline, setTimeline] = useState(timelines[0]!)
  const [message, setMessage] = useState('')
  const [honey, setHoney] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const next: Errors = {}
    if (name.trim().length < 2) next.name = 'Please enter your name.'
    if (!isEmail(email)) next.email = 'Please enter a valid email address.'
    if (!services.length) next.services = 'Pick at least one service (or “Not sure yet”).'
    if (message.trim().length < 10)
      next.message = 'A line or two about what you are building helps me scope it.'
    setErrors(next)
    if (Object.keys(next).length) return
    setState('sending')
    const labels = serviceOptions.filter((o) => services.includes(o.id)).map((o) => o.label)
    const res = await sendLead(
      `🔔 NEW LEAD: ${name.trim()}${company.trim() ? ` (${company.trim()})` : ''} — ${labels.join(', ')}`,
      {
        Name: name.trim(),
        email: email.trim(),
        Company: company.trim() || '—',
        'Phone / WhatsApp': phone.trim() || '—',
        Services: labels.join(', '),
        Timeline: timeline,
        Message: message.trim(),
      },
      honey,
      { kind: 'enquiry', name: name.trim() },
    )
    setState(res.ok ? 'sent' : 'failed')
  }

  if (state === 'sent') {
    return (
      <div
        role="status"
        className={cn('rounded-2xl border border-emerald-500/40 bg-emerald-500/[0.07] p-8', className)}
      >
        <p className="font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase">Message sent</p>
        <p className="text-text-0 mt-3 text-2xl font-semibold">
          Thanks, {name.trim().split(' ')[0]}. I have your message.
        </p>
        <p className="text-text-1 mt-3">
          I reply personally within {site.promises.replyWithinBusinessHours} hours, from {site.email.general}.
          Check your spam folder if you don’t see it.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn('border-line bg-bg-1 relative rounded-2xl border p-6 md:p-8', className)}
    >
      <Honeypot value={honey} onChange={setHoney} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" required error={errors.name}>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            aria-invalid={!!errors.name}
          />
        </Field>
        <Field label="Work email" required error={errors.email}>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            aria-invalid={!!errors.email}
          />
        </Field>
        <Field label="Company">
          <Input value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
        </Field>
        <Field label="Phone / WhatsApp">
          <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
        </Field>
      </div>
      <div className="mt-6">
        <ServicePicker value={services} onChange={setServices} error={errors.services} />
      </div>
      <div className="mt-6 grid gap-5">
        <Field label="When do you need it?" required>
          <Select value={timeline} onChange={(e) => setTimeline(e.target.value)}>
            {timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
        <Field
          label="What are you building, and what should I test?"
          required
          error={errors.message}
          hint="Product, tech stack, rough size (users, endpoints, cloud accounts), deadline or audit. No secrets here please."
        >
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            aria-invalid={!!errors.message}
          />
        </Field>
      </div>
      {state === 'failed' && (
        <p
          role="alert"
          className="text-text-1 mt-5 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm"
        >
          The form could not be sent right now. Please email me at{' '}
          <a className="text-red-400 underline" href={mailtoLink(`Enquiry from ${name.trim()}`)}>
            {site.email.general}
          </a>{' '}
          instead. Sorry about that.
        </p>
      )}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-text-2 text-xs">
          NDA available before you share details. Your data is used only to reply to you.
        </p>
        <button
          type="submit"
          disabled={state === 'sending'}
          data-event="contact_form_submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-3.5 font-medium text-white shadow-[0_0_30px_rgba(239,68,68,0.35)] transition-colors hover:bg-red-500 disabled:opacity-60"
        >
          {state === 'sending' ? 'Sending…' : 'Send enquiry'}
          <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  )
}
