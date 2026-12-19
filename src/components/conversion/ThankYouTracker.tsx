'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'
import { LEAD_PENDING } from '@/components/forms/submit'

/**
 * Fires the GA4 `generate_lead` conversion once per real submission. Direct
 * visits and reloads of /thank-you do not count.
 */
export function ThankYouTracker() {
  useEffect(() => {
    let form: string | null = null
    try {
      form = sessionStorage.getItem(LEAD_PENDING)
      sessionStorage.removeItem(LEAD_PENDING)
    } catch {}
    if (!form) return
    const q = new URLSearchParams(location.search)
    // Analytics may still be loading after consent; give it a moment.
    const t = setTimeout(() => track('generate_lead', { form, service: q.get('service') || undefined, topic: q.get('topic') || undefined }), 400)
    return () => clearTimeout(t)
  }, [])
  return null
}
