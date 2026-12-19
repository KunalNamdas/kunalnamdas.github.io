import type { MDXComponents } from 'mdx/types'
import type { ComponentProps } from 'react'
import Link from '@/components/ui/SiteLink'
import { Callout } from '@/components/content/Callout'
import { headingId } from '@/lib/heading-id'

/** Slug for in-article anchors, from a heading's plain text. */
function slugify(children: unknown): string | undefined {
  const text = typeof children === 'string' ? children : Array.isArray(children) ? children.filter((c) => typeof c === 'string').join('') : ''
  return text ? headingId(text) : undefined
}

function A({ href = '', children, ...rest }: ComponentProps<'a'>) {
  const cls = 'text-red-400 underline decoration-red-400/40 underline-offset-4 hover:decoration-red-400'
  if (href.startsWith('/') || href.startsWith('#')) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
      {children}
    </a>
  )
}

/** Long-form typography for MDX articles (case studies, field notes). */
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 id={slugify(children)} className="mt-14 scroll-mt-32 text-2xl font-bold text-text-0 first:mt-0 md:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 id={slugify(children)} className="mt-10 scroll-mt-32 text-xl font-semibold text-text-0">
      {children}
    </h3>
  ),
  p: (p) => <p className="mt-5 text-base leading-[1.8] text-text-1 md:text-[1.0625rem]" {...p} />,
  ul: (p) => <ul className="mt-5 list-disc space-y-2.5 pl-5 text-text-1 marker:text-red-400" {...p} />,
  ol: (p) => <ol className="mt-5 list-decimal space-y-2.5 pl-5 text-text-1 marker:font-mono marker:text-red-400" {...p} />,
  li: (p) => <li className="pl-1 leading-relaxed" {...p} />,
  strong: (p) => <strong className="font-semibold text-text-0" {...p} />,
  a: A,
  blockquote: (p) => <blockquote className="mt-6 border-l-2 border-red-500 pl-5 text-text-1 italic" {...p} />,
  hr: () => <hr className="my-12 border-line" />,
  code: (p) => <code className="rounded bg-bg-2 px-1.5 py-0.5 font-mono text-[0.85em] text-text-0 [overflow-wrap:anywhere]" {...p} />,
  pre: ({ children, ...p }) => (
    <pre
      className="mt-6 overflow-x-auto rounded-xl border border-line bg-bg-0 p-5 font-mono text-[0.8rem] leading-relaxed text-text-1 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit"
      tabIndex={0}
      {...p}
    >
      {children}
    </pre>
  ),
  table: (p) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-line" tabIndex={0}>
      <table className="w-full min-w-[32rem] text-left text-sm" {...p} />
    </div>
  ),
  th: (p) => <th className="border-b border-line bg-bg-1 px-4 py-3 font-mono text-[0.7rem] tracking-wide text-text-2 uppercase" {...p} />,
  td: (p) => <td className="border-b border-line px-4 py-3 align-top text-text-1" {...p} />,
  Callout,
}

export function useMDXComponents(): MDXComponents {
  return components
}
