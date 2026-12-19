import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

const field =
  'w-full rounded-xl border border-line bg-bg-1 px-4 py-3 text-[0.95rem] text-text-0 placeholder:text-text-2 transition-colors duration-200 hover:border-line-strong focus:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-500/25 aria-[invalid=true]:border-red-500 disabled:opacity-50'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={cn(field, 'h-12', className)} {...props} />
}

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea className={cn(field, 'min-h-28 resize-y', className)} {...props} />
}

export function Select({ className, children, ...props }: ComponentProps<'select'>) {
  return (
    <div className="relative">
      <select className={cn(field, 'h-12 appearance-none pr-10', className)} {...props}>
        {children}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="text-text-1 pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2"
      >
        <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  )
}

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return <label className={cn('text-text-0 mb-1.5 block text-sm font-medium', className)} {...props} />
}

export function Checkbox({ className, label, ...props }: ComponentProps<'input'> & { label: ReactNode }) {
  return (
    <label className={cn('text-text-1 flex cursor-pointer items-start gap-3 text-sm', className)}>
      <input
        type="checkbox"
        className="border-line-strong bg-bg-1 checked:bg-[url(&quot;data:image/svg+xml,%3Csvg viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='m4 8 3 3 5-6' fill='none' stroke='white' stroke-width='2'/%3E%3C/svg%3E&quot;)] mt-0.5 h-4 w-4 shrink-0 appearance-none rounded border checked:border-red-500 checked:bg-red-500"
        {...props}
      />
      <span>{label}</span>
    </label>
  )
}

type FieldProps = {
  id: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: ReactNode
}

/** Label + control + hint/error, wired with aria attributes by the caller via ids. */
export function Field({ id, label, hint, error, required, children }: FieldProps) {
  return (
    <div>
      <Label htmlFor={id}>
        {label}
        {required && (
          <span className="ml-0.5 text-red-400" aria-hidden>
            *
          </span>
        )}
      </Label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-text-2 mt-1.5 text-xs">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
