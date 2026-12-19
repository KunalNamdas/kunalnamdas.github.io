'use client'

import { useEffect, useState, type ComponentType } from 'react'
import { usePathname } from 'next/navigation'
import { track } from '@/lib/analytics'

const KEY = 'zf-exit-shown'
/** Pages where an exit offer would get in the way or repeat what's already there. */
const skip = ['/contact', '/thank-you', '/resources/sample-security-report', '/privacy', '/terms', '/cookies', '/disclaimer', '/responsible-disclosure', '/careers']

/**
 * Exit-intent offer (spec 12): desktop only, once per session, after the
 * visitor has spent a little time on the page. The dialog (and the download
 * form inside it) loads only when it is about to show.
 */
export function ExitIntent() {
  const pathname = usePathname()
  const [Dialog, setDialog] = useState<ComponentType<{ onClose: () => void }> | null>(null)

  useEffect(() => {
    if (skip.includes(pathname)) return
    if (!window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches) return
    try {
      if (sessionStorage.getItem(KEY)) return
    } catch {
      return
    }
    let armed = false
    const arm = setTimeout(() => {
      armed = true
      void import('./ExitIntentDialog') // warm the chunk
    }, 12000)
    const onOut = (e: MouseEvent) => {
      if (!armed || e.relatedTarget || e.clientY > 8) return
      if (document.querySelector('dialog[open]')) return
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {}
      document.removeEventListener('mouseout', onOut)
      import('./ExitIntentDialog').then((m) => {
        setDialog(() => m.ExitIntentDialog)
        track('exit_intent_shown', { page_path: location.pathname })
      })
    }
    document.addEventListener('mouseout', onOut)
    return () => {
      clearTimeout(arm)
      document.removeEventListener('mouseout', onOut)
    }
  }, [pathname])

  if (!Dialog) return null
  return <Dialog onClose={() => setDialog(null)} />
}
