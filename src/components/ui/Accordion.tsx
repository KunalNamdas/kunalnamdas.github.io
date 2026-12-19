'use client'

import { useId, useState, type ReactNode } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { cn } from '@/lib/utils'

export type AccordionItem = { question: string; answer: ReactNode }

type Props = { items: AccordionItem[]; allowMultiple?: boolean; defaultOpen?: number; className?: string }

/**
 * Accessible accordion (button + region pattern). Content stays in the DOM
 * markup order for SEO; collapsed panels are hidden from AT.
 */
export function Accordion({ items, allowMultiple = false, defaultOpen, className }: Props) {
  const base = useId()
  const [open, setOpen] = useState<number[]>(defaultOpen != null ? [defaultOpen] : [])

  const toggle = (i: number) =>
    setOpen((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : allowMultiple ? [...cur, i] : [i]))

  return (
    <div className={cn('divide-line border-line bg-bg-1/60 divide-y rounded-2xl border', className)}>
      {items.map((item, i) => {
        const isOpen = open.includes(i)
        const btnId = `${base}-b${i}`
        const panelId = `${base}-p${i}`
        return (
          <div key={i}>
            <h3 className="text-base">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="group font-display text-text-0 flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-base font-medium transition-colors hover:text-red-400 md:px-6"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className={cn(
                    'border-line-strong relative grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-[transform,border-color] duration-300 group-hover:border-red-400',
                    isOpen && 'rotate-45 border-red-500',
                  )}
                >
                  <span className="absolute h-px w-3 bg-current" />
                  <span className="absolute h-3 w-px bg-current" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="text-text-1 px-5 pb-6 text-[0.95rem] leading-relaxed md:px-6">
                    {item.answer}
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
