import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getLocation, locationMetadata, locations } from '@/data/locations'
import { pageMetadata } from '@/lib/seo'
import { LocationPage } from '@/components/landing/LocationPage'

const PREFIX = '/locations/'

export const dynamicParams = false

export function generateStaticParams() {
  return locations.filter((l) => l.path.startsWith(PREFIX)).map((l) => ({ slug: l.path.slice(PREFIX.length).split('/') }))
}

type Props = { params: Promise<{ slug: string[] }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const l = getLocation(PREFIX + slug.join('/'))
  return l ? pageMetadata(locationMetadata(l)) : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const l = getLocation(PREFIX + slug.join('/'))
  if (!l) notFound()
  return <LocationPage l={l} />
}
