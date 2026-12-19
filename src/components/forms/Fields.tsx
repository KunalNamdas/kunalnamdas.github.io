'use client'

import type { ComponentProps, ReactNode } from 'react'
import { serviceOptions, type ServiceId } from '@/lib/forms'
import { cn } from '@/lib/utils'

const control =
  'w-full rounded-xl border border-line bg-bg-0 px-4 py-3 text-sm text-text-0 placeholder:text-text-2 transition-colors outline-none hover:border-line-strong focus:border-red-500 focus:ring-2 focus:ring-red-500/25 aria-[invalid=true]:border-red-500'

export function Field({
  label,
  required,
  hint,
  error,
  children,
  className,
}: {
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
  className?: string
}) {
  return (
    <label className={cn('block', className)}>
      <span className="text-text-1 mb-1.5 block text-sm font-medium">
        {label}
        {required ? (
          <span className="text-red-400"> *</span>
        ) : (
          <span className="text-text-2 font-normal"> (optional)</span>
        )}
      </span>
      {children}
      {error ? (
        <span role="alert" className="mt-1.5 block text-xs text-red-400">
          {error}
        </span>
      ) : (
        hint && <span className="text-text-2 mt-1.5 block text-xs">{hint}</span>
      )}
    </label>
  )
}

export function Input(props: ComponentProps<'input'>) {
  return <input {...props} className={cn(control, props.className)} />
}

export function Textarea(props: ComponentProps<'textarea'>) {
  return <textarea {...props} className={cn(control, 'min-h-28 resize-y', props.className)} />
}

export function Select(props: ComponentProps<'select'>) {
  return (
    <select {...props} className={cn(control, 'appearance-none bg-[length:12px] pr-10', props.className)} />
  )
}

/** Hidden from people, filled by bots: submissions with a value are dropped by FormSubmit. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute h-0 w-0 overflow-hidden opacity-0">
      <label>
        Leave this empty
        <input
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          name="_honey"
        />
      </label>
    </div>
  )
}

/** Service chips (multi-select checkboxes). */
export function ServicePicker({
  value,
  onChange,
  error,
  compact = false,
}: {
  value: ServiceId[]
  onChange: (v: ServiceId[]) => void
  error?: string
  compact?: boolean
}) {
  const toggle = (id: ServiceId) =>
    onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id])
  return (
    <fieldset>
      <legend className="text-text-1 mb-2 text-sm font-medium">
        Which services do you need? <span className="text-red-400">*</span>
      </legend>
      <div className={cn('flex flex-wrap gap-2', compact && 'gap-1.5')}>
        {serviceOptions.map((o) => {
          const on = value.includes(o.id)
          return (
            <label
              key={o.id}
              className={cn(
                'cursor-pointer rounded-full border px-3.5 py-2 text-xs transition-colors select-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red-500/40',
                on
                  ? 'text-text-0 border-red-500 bg-red-500/15'
                  : 'border-line text-text-2 hover:border-line-strong hover:text-text-1',
              )}
            >
              <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(o.id)} />
              <span aria-hidden className={cn('mr-1.5 inline-block', on ? 'text-red-400' : 'text-text-2')}>
                {on ? '✓' : '+'}
              </span>
              {o.label}
            </label>
          )
        })}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </fieldset>
  )
}
