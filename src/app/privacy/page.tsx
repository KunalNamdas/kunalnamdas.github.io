import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { inbox, site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { LegalPage, type LegalSection } from '@/components/company/LegalPage'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy | Kunal Namdas',
  description:
    'How this personal website by Kunal Namdas handles your data: no cookies and no tracking. Forms and emails you send are used only to reply to you.',
  path: '/privacy',
  ogImage: '/og/privacy.png',
})

const sections: LegalSection[] = [
  {
    title: 'Who runs this site',
    body: (
      <p>
        This is the personal website of {site.name}, an offensive security specialist based in{' '}
        {site.location.region}, {site.location.countryName}. It is a static website hosted on GitHub Pages.
        You can reach me at <a href={`mailto:${inbox.privacy}`}>{inbox.privacy}</a>.
      </p>
    ),
  },
  {
    title: 'What I collect',
    body: (
      <>
        <p>
          <strong>Nothing automatically.</strong> This site sets no cookies and runs no analytics or
          advertising scripts. Pages are plain static files.
        </p>
        <p>
          <strong>What you send me.</strong> If you email me or message me on LinkedIn, I receive the details
          you choose to share, such as your name, email address, company and what you would like tested. I use
          them only to reply and, if we work together, to scope and deliver the engagement.
        </p>
        <p>
          <strong>Forms.</strong> The enquiry form and the sample-report download form send what you type
          (name, email, company, the services you pick and your message) to my Gmail inbox through a small
          script in my own Google account, so it is handled under{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google&rsquo;s privacy policy
          </a>
          . You get one automatic thank-you email from me, and download forms also get the report link. I use
          your details only to reply to you, and follow up at most once after a download. Nothing is sold or
          shared.
        </p>
      </>
    ),
  },
  {
    title: 'Hosting logs',
    body: (
      <p>
        GitHub, which hosts this site, may log technical data such as IP addresses to keep its service secure
        and running. That data is handled under{' '}
        <a
          href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub&rsquo;s privacy statement
        </a>
        . I do not receive or use those logs.
      </p>
    ),
  },
  {
    title: 'Engagement data',
    body: (
      <p>
        Data I see during an authorized security engagement is governed by the written agreement and NDA for
        that engagement, not by this page. It is kept only as long as that agreement allows and is never
        shared with anyone outside it.
      </p>
    ),
  },
  {
    title: 'Your rights',
    body: (
      <p>
        You can ask what I hold about you, ask me to correct it, or ask me to delete it, at any time, by
        emailing <a href={`mailto:${inbox.privacy}`}>{inbox.privacy}</a>. These rights apply under
        India&rsquo;s Digital Personal Data Protection Act, 2023 and, where it applies to you, the GDPR.
      </p>
    ),
  },
  {
    title: 'Third-party links',
    body: (
      <p>
        This site links to LinkedIn, GitHub, YouTube and other services. They have their own privacy policies.
        See also the <Link href="/disclaimer">disclaimer</Link>.
      </p>
    ),
  },
]

const faqs = [
  {
    question: 'Does this site use cookies?',
    answer: 'No. There are no cookies, no analytics and no tracking scripts on this site.',
  },
  {
    question: 'How do I get my data deleted?',
    answer: `Email ${inbox.privacy} and I will delete what I hold about you, unless an active engagement agreement requires otherwise.`,
  },
]

export default function Page() {
  return (
    <LegalPage
      path="/privacy"
      eyebrow="Privacy"
      title="Privacy policy"
      intro={
        <p>
          Short version: no cookies and no tracking. Only what you choose to send me, by form or email, is
          kept, and only to reply to you.
        </p>
      }
      sections={sections}
      faqs={faqs}
      legalReview={false}
    />
  )
}
