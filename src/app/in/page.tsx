import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getLocation, locationMetadata } from '@/data/locations'
import { pageMetadata } from '@/lib/seo'
import { LocationPage } from '@/components/landing/LocationPage'

const l = getLocation('/in')

export function generateMetadata(): Metadata {
  return l ? pageMetadata(locationMetadata(l)) : {}
}

export default function Page() {
  if (!l) notFound()
  return <LocationPage l={l} />
}
