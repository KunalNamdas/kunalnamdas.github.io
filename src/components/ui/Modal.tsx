'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = { open: boolean; onClose: () => void; title: string; children: ReactNode; className?: string }

/** Native <dialog> modal: focus trap, Esc to close and inert background for free. */
export function Modal({ open, onClose, title, children, className }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      aria-label={title}
      className={cn(
        'border-line bg-bg-1 text-text-1 m-auto w-[min(92vw,34rem)] rounded-2xl border p-0 shadow-[0_30px_120px_-20px_rgb(225_6_0/0.35)] backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-[fade-in_.25s_ease-out]',
        className,
      )}
    >
      <div className="border-line flex items-center justify-between border-b px-6 py-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="text-text-1 hover:bg-bg-3 hover:text-text-0 grid h-9 w-9 place-items-center rounded-full"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4">
            <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
      <div className="p-6">{children}</div>
    </dialog>
  )
}
