'use client'

import { useState } from 'react'
import { AnimatedLogo } from '@/components/brand/AnimatedLogo'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'

export function LogoReplay() {
  const [k, setK] = useState(0)
  return (
    <div className="flex flex-wrap items-center gap-6">
      <AnimatedLogo key={k} forceDraw className="h-14" />
      <AnimatedLogo key={`m${k}`} forceDraw withWordmark={false} className="h-14" />
      <Button variant="ghost" size="sm" onClick={() => setK((x) => x + 1)}>
        Replay draw-in
      </Button>
      <span className="text-xs text-text-2">Hover the logo for the glow pulse.</span>
    </div>
  )
}

export function ModalDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="ghost" onClick={() => setOpen(true)}>
        Open modal
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Get the sample VAPT report">
        <p className="text-sm">Native dialog: focus is trapped, Esc closes it, and the page behind becomes inert.</p>
        <div className="mt-5 space-y-4">
          <Field id="m-email" label="Work email" required>
            <Input id="m-email" type="email" placeholder="you@company.com" />
          </Field>
          <Button className="w-full" onClick={() => setOpen(false)}>
            Close (demo)
          </Button>
        </div>
      </Modal>
    </>
  )
}
