import type { Metadata } from 'next'
import { site } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'

type PageMetaInput = {
  /** ≤ 60 chars, keyword first, brand last, e.g. "AI Red Teaming Services | Kunal Namdas" */
  title: string
  /** 140–160 chars, includes a call to action */
  description: string
  path: string
  /** OG locale, e.g. en_IN for India pages, en_AE for UAE pages */
  locale?: string
  noindex?: boolean
  /** With noindex: still let crawlers follow the page's links (e.g. blog tag pages) */
  follow?: boolean
  ogType?: 'website' | 'article'
  /** Path of a custom OG image (otherwise the route's opengraph-image file convention applies) */
  ogImage?: string
}

/** Builds complete per-page metadata. Use in every route's `generateMetadata`/`metadata`. */
export function pageMetadata({
  title,
  description,
  path,
  locale = 'en_IN',
  noindex = false,
  follow = false,
  ogType = 'website',
  ogImage,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path)
  if (process.env.NODE_ENV !== 'production') {
    if (title.length > 60) console.warn(`[seo] title > 60 chars (${title.length}) on ${path}`)
    if (description.length < 140 || description.length > 160)
      console.warn(`[seo] description ${description.length} chars (want 140–160) on ${path}`)
  }
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow } : { index: true, follow: true },
    openGraph: {
      type: ogType,
      url,
      title,
      description,
      siteName: site.name,
      locale,
      ...(ogImage && { images: [{ url: absoluteUrl(ogImage), width: 1200, height: 630, alt: title }] }),
    },
    twitter: { card: 'summary_large_image', title, description, ...(ogImage && { images: [absoluteUrl(ogImage)] }) },
  }
}
