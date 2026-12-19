'use client'

import { useRef, useState, type FormEvent } from 'react'
import { isEmail, reportService, sendLead, serviceOptions, type ServiceId } from '@/lib/forms'
import { Field, Honeypot, Input, ServicePicker } from './Fields'
import { cn } from '@/lib/utils'

type Props = {
  slug: string
  title: string
  pdf: string
  fileName: string
  label?: string
  variant?: 'primary' | 'ghost'
  className?: string
}

/**
 * "Download PDF" button that opens a short form, emails the lead to Kunal,
 * then starts the download. The visitor always gets the file, even if the
 * email service is down.
 */
export function ReportDownload({
  slug,
  title,
  pdf,
  fileName,
  label = 'Download PDF',
  variant = 'primary',
  className,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [services, setServices] = useState<ServiceId[]>(reportService[slug] ? [reportService[slug]] : [])
  const [honey, setHoney] = useState('')
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'services', string>>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')

  function download() {
    const a = document.createElement('a')
    a.href = pdf
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (name.trim().length < 2) next.name = 'Please enter your name.'
    if (!isEmail(email)) next.email = 'Please enter a valid email address.'
    if (!services.length) next.services = 'Pick at least one service.'
    setErrors(next)
    if (Object.keys(next).length) return
    // Download first, email in the background: the visitor never waits on the mail script.
    download()
    setState('done')
    void sendLead(
      `📄 REPORT DOWNLOAD: ${name.trim()}${company.trim() ? ` (${company.trim()})` : ''} — ${title}`,
      {
        Name: name.trim(),
        email: email.trim(),
        Company: company.trim() || '—',
        'Report downloaded': title,
        'Services interested in': serviceOptions
          .filter((o) => services.includes(o.id))
          .map((o) => o.label)
          .join(', '),
      },
      honey,
      { kind: 'download', name: name.trim(), report: slug },
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        data-event="report_download_open"
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors',
          variant === 'primary'
            ? 'bg-red-600 text-white shadow-[0_0_30px_rgba(239,68,68,0.3)] hover:bg-red-500'
            : 'border-line text-text-0 border hover:border-red-500/60',
          className,
        )}
      >
        <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-none stroke-current stroke-2">
          <path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {label}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={`dl-${slug}-title`}
        className="border-line bg-bg-1 text-text-1 m-auto w-[min(36rem,calc(100vw-2rem))] rounded-2xl border p-0 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="relative max-h-[90dvh] overflow-y-auto p-6 md:p-8">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close"
            className="text-text-2 hover:text-text-0 absolute top-4 right-4 rounded-full p-2"
          >
            ✕
          </button>
          {state === 'done' ? (
            <div role="status">
              <p className="font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase">
                Download started
              </p>
              <p id={`dl-${slug}-title`} className="text-text-0 mt-3 text-2xl font-semibold">
                Thanks, {name.trim().split(' ')[0]}.
              </p>
              <p className="mt-3 text-sm">
                Your PDF should be downloading. If not,{' '}
                <a href={pdf} download={fileName} className="text-red-400 underline">
                  click here
                </a>
                . I’ll follow up once by email in case you want a test like this for your own systems.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="relative">
              <p className="font-mono text-xs tracking-[0.2em] text-red-400 uppercase">
                Free sample report · PDF
              </p>
              <h2 id={`dl-${slug}-title`} className="text-text-0 mt-2 pr-8 text-xl font-semibold md:text-2xl">
                {title}
              </h2>
              <p className="text-text-2 mt-2 text-sm">
                Tell me who you are and the PDF downloads straight away.
              </p>
              <Honeypot value={honey} onChange={setHoney} />
              <div className="mt-6 grid gap-4">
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
                  <Input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    autoComplete="organization"
                  />
                </Field>
                <ServicePicker value={services} onChange={setServices} error={errors.services} compact />
              </div>
              <button
                type="submit"
                disabled={state === 'sending'}
                data-event="report_download_submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3.5 font-medium text-white transition-colors hover:bg-red-500 disabled:opacity-60"
              >
                {state === 'sending' ? 'Preparing…' : 'Get the PDF'}
              </button>
              <p className="text-text-2 mt-3 text-center text-xs">
                The online version stays free to read, no form needed.
              </p>
            </form>
          )}
        </div>
      </dialog>
    </>
  )
}
