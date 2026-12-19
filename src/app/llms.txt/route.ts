import { site } from '@/config/site'
import { services } from '@/data/services'
import { projects } from '@/data/projects'
import { getPosts } from '@/lib/blog'
import { getCaseStudies } from '@/lib/content'
import { absoluteUrl } from '@/lib/utils'
import { sampleReports, reportPath } from '@/data/sample-reports'

export const dynamic = 'force-static'

const link = (title: string, path: string, note: string) => `- [${title}](${absoluteUrl(path)}): ${note}`

/**
 * llms.txt (https://llmstxt.org): a plain Markdown map of the site for AI
 * assistants and answer engines. Built from the same data as the pages, so it
 * never lists a page that does not exist. AI security comes first, as on the site.
 */
export async function GET() {
  const posts = await getPosts()
  const cases = await getCaseStudies()
  const ai = services.filter((s) => s.category === 'AI security')
  const offensive = services.filter((s) => s.category !== 'AI security')
  const aiPosts = posts.filter((p) => p.category === 'ai-security')
  const otherPosts = posts.filter((p) => p.category !== 'ai-security')

  const body = `# ${site.name}

> ${site.description}

${site.name} is based in ${site.location.region}, ${site.location.countryName}. The site is a personal portfolio: everything is written in the first person, case studies are illustrative composites (not named clients), and every blog post lists its sources.

Contact: ${absoluteUrl('/contact')}${site.socials.github ? ` | GitHub: ${site.socials.github}` : ''}${site.socials.linkedin ? ` | LinkedIn: ${site.socials.linkedin}` : ''}

## About

${link('About', '/about', 'who I am, focus areas and how I work')}
${link('Experience and skills', '/experience', 'skills matrix (AI security first) and journey')}
${link('Projects', '/projects', `${projects.length} open-source security repositories with summaries`)}
${link('Research', '/research', 'AI security research, case studies, articles and field notes')}
${link('Methodology', '/methodology', 'how a red team engagement and a penetration test run, step by step')}

## AI and LLM security

${ai.map((s) => link(s.shortName, s.path, s.meta.description)).join('\n')}

## Red teaming and penetration testing

${offensive.map((s) => link(s.shortName, s.path, s.meta.description)).join('\n')}

## Blog: AI security

${aiPosts.map((p) => link(p.title, `/blog/${p.slug}`, p.description)).join('\n')}

## Blog: red teaming, pentesting and cloud

${otherPosts.map((p) => link(p.title, `/blog/${p.slug}`, p.description)).join('\n')}

## Case studies (illustrative)

${cases.map((c) => link(c.title, `/case-studies/${c.slug}`, c.description)).join('\n')}

## Optional

${link('Glossary', '/glossary', 'AI security, red team and pentest terms in plain English')}
${link('Security checklists', '/resources/security-checklists', 'LLM, web app, API and cloud checklists')}
${link('Sample reports', '/resources/sample-security-report', 'one full example VAPT report per service, free to read online, PDF on request')}
${sampleReports.map((r) => link(`Sample ${r.service} report`, reportPath(r.slug), r.tagline)).join('\n')}
${link('Blog RSS', '/blog/rss.xml', 'feed of every post')}
${link('Sitemap', '/sitemap.xml', 'every indexable URL')}
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
