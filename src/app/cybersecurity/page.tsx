import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getService, serviceMetadata } from '@/data/services'
import { pageMetadata } from '@/lib/seo'
import { ServicePage } from '@/components/service/ServicePage'

const s = getService('/cybersecurity')

export function generateMetadata(): Metadata {
  return s ? pageMetadata(serviceMetadata(s)) : {}
}

export default function Page() {
  if (!s) notFound()
  return <ServicePage s={s} />
}
