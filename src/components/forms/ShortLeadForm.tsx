'use client'

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useForm, type Resolver } from 'react-hook-form'
import { serviceOptions } from '@/lib/lead-options'
import type { ShortLead } from '@/lib/lead-schema'
import { track } from '@/lib/analytics'
import { Button } from '@/components/ui/Button'
import { Field, Input, Select } from '@/components/ui/Input'
import { cn } from '@/lib/utils'
import { Turnstile, turnstileOn } from './Turnstile'
import { postLead, SubmitAlert, thankYouUrl, TrustLine, type SubmitStatus } from './submit'

/** zod + resolver load on first validation, keeping them out of the initial bundle. */
const loadValidator = () =>
  Promise.all([import('@hookform/resolvers/zod'), import('@/lib/lead-schema')]).then(([r, s]) => r.zodResolver(s.shortLeadSchema))
const lazyResolver: Resolver<ShortLead> = async (values, ctx, opts) => (await loadValidator())(values, ctx, opts)


/** Inline short lead form (name, work email, service). Used in the final CTA of every page. */
export function ShortLeadForm({ className, idPrefix = 'lead' }: { className?: string; idPrefix?: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [started, setStarted] = useState(false)
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShortLead>({ resolver: lazyResolver, defaultValues: { service: undefined } })

  const onSubmit = async (data: ShortLead) => {
    if (turnstileOn && !token) return setStatus('captcha')
    setStatus('sending')
    const r = await postLead({ ...data, form: 'short', page: pathname, turnstileToken: token || undefined })
    if (r === 'ok') {
      track('form_submit', { form: 'short_lead', service: data.service })
      router.push(thankYouUrl('short', { service: data.service }))
      return
    }
    track('form_error', { form: 'short_lead', error: r })
    setStatus(r)
    setResetKey((k) => k + 1)
  }

  const p = idPrefix
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={() => {
        if (!started) {
          setStarted(true)
          void loadValidator()
          track('form_start', { form: 'short_lead' })
        }
      }}
      noValidate
      className={cn('grid gap-4', className)}
      aria-label="Request a quote"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${p}-name`} label="Name" required error={errors.name?.message}>
          <Input id={`${p}-name`} autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${p}-name-error` : undefined} {...register('name')} />
        </Field>
        <Field id={`${p}-email`} label="Work email" required error={errors.email?.message}>
          <Input id={`${p}-email`} type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${p}-email-error` : undefined} {...register('email')} />
        </Field>
      </div>
      <Field id={`${p}-service`} label="What do you need tested?" required error={errors.service?.message}>
        <Select id={`${p}-service`} defaultValue="" aria-invalid={!!errors.service} aria-describedby={errors.service ? `${p}-service-error` : undefined} {...register('service')}>
          <option value="" disabled>Choose a service</option>
          {serviceOptions.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </Select>
      </Field>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${p}-website`}>Website</label>
        <input id={`${p}-website`} tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <Turnstile onToken={setToken} action="short_lead" resetKey={resetKey} />

      <Button type="submit" size="lg" arrow disabled={status === 'sending'} className="w-full">
        {status === 'sending' ? 'Sending…' : 'Get my free scoping call'}
      </Button>

      <SubmitAlert status={status} />
      <TrustLine />
    </form>
  )
}
