/** Anchor id for an article heading. Shared by the MDX heading components and the blog TOC so links always match. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
