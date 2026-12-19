import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getSolution, solutionMetadata, solutions } from '@/data/solutions'
import { pageMetadata } from '@/lib/seo'
import { SolutionPage } from '@/components/landing/SolutionPage'

const PREFIX = '/solutions/'

export const dynamicParams = false

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.path.slice(PREFIX.length) }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = getSolution(PREFIX + slug)
  return s ? pageMetadata(solutionMetadata(s)) : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const s = getSolution(PREFIX + slug)
  if (!s) notFound()
  return <SolutionPage s={s} />
}
