import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { compliance, complianceMetadata, getCompliance } from '@/data/compliance'
import { pageMetadata } from '@/lib/seo'
import { CompliancePage } from '@/components/landing/CompliancePage'

const PREFIX = '/compliance/'

export const dynamicParams = false

export function generateStaticParams() {
  return compliance.map((c) => ({ slug: c.path.slice(PREFIX.length) }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const c = getCompliance(PREFIX + slug)
  return c ? pageMetadata(complianceMetadata(c)) : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const c = getCompliance(PREFIX + slug)
  if (!c) notFound()
  return <CompliancePage c={c} />
}
