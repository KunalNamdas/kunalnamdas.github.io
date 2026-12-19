import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getIndustry, industryMetadata, industryPages } from '@/data/industries'
import { pageMetadata } from '@/lib/seo'
import { IndustryPage } from '@/components/landing/IndustryPage'

const PREFIX = '/industries/'

export const dynamicParams = false

export function generateStaticParams() {
  return industryPages.map((i) => ({ slug: i.path.slice(PREFIX.length) }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const i = getIndustry(PREFIX + slug)
  return i ? pageMetadata(industryMetadata(i)) : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const i = getIndustry(PREFIX + slug)
  if (!i) notFound()
  return <IndustryPage i={i} />
}
