import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { services, getService, serviceMetadata } from '@/data/services'
import { pageMetadata } from '@/lib/seo'
import { ServicePage } from '@/components/service/ServicePage'

const PREFIX = '/cybersecurity/'

export const dynamicParams = false

export function generateStaticParams() {
  return services.filter((s) => s.path.startsWith(PREFIX)).map((s) => ({ slug: s.path.slice(PREFIX.length).split('/') }))
}

type Props = { params: Promise<{ slug: string[] }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = getService(PREFIX + slug.join('/'))
  if (!s) return {}
  return pageMetadata(serviceMetadata(s))
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const s = getService(PREFIX + slug.join('/'))
  if (!s) notFound()
  return <ServicePage s={s} />
}
