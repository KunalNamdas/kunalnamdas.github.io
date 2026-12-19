'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { GatedDownload } from '@/components/forms/GatedDownload'
import { Icon } from '@/components/ui/Icon'
import { track } from '@/lib/analytics'

export function ExitIntentDialog({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(true)
  const close = () => {
    setOpen(false)
    track('exit_intent_dismissed', { page_path: location.pathname })
    onClose()
  }
  return (
    <Modal open={open} onClose={close} title="Before you go: see a real report format">
      <div className="grid gap-5">
        <p className="text-sm leading-relaxed text-text-1">
          Most pentest reports look alike from the outside. Ours shows proof, business impact, the fix and the retest status for every finding. Download the
          sample, built on a fictional company, and judge the format for yourself.
        </p>
        <ul className="grid gap-2 text-sm text-text-1">
          {['Executive summary your board can read', 'Every finding with proof and a CVSS v4.0 score', 'Developer-ready fixes and the retest result'].map((t) => (
            <li key={t} className="flex gap-2.5">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              {t}
            </li>
          ))}
        </ul>
        <GatedDownload asset="sample-vapt-report" idPrefix="exit" cta="Send me the sample report" compact />
        <p className="text-xs text-text-2">Illustrative engagement: anonymised and representative of typical findings.</p>
      </div>
    </Modal>
  )
}
