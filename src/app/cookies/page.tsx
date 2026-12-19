import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { inbox } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { LegalPage, type LegalSection } from '@/components/company/LegalPage'
import { CookieSettingsInline } from '@/components/analytics/CookieSettingsInline'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy: What We Store and Why | Zenforce',
  description: 'Every cookie and browser storage item gozenforce.com uses, why it is there and how long it lasts. Analytics stays off unless you opt in. Change it anytime.',
  path: '/cookies',
  ogImage: '/og/cookies',
})

type Row = { name: string; type: string; purpose: string; duration: string }

const essential: Row[] = [
  { name: 'zf-consent', type: 'Local storage', purpose: 'Remembers your cookie choice, so the banner does not reappear on every page.', duration: 'Until you clear it or change your choice' },
  { name: 'zf-pre', type: 'Session storage', purpose: 'Shows the intro animation only on your first page view.', duration: 'Until you close the tab' },
  { name: 'zf-exit-shown', type: 'Session storage', purpose: 'Makes sure the sample-report offer appears at most once per visit.', duration: 'Until you close the tab' },
  { name: 'zf-download-contact', type: 'Local storage', purpose: 'Prefills the download form after your first download. Stays on your device only.', duration: 'Until you clear it' },
]

const analytics: Row[] = [
  { name: '_ga', type: 'Cookie (Google Analytics 4)', purpose: 'Distinguishes visitors, so we can count unique visits.', duration: '2 years (Google default)' },
  { name: '_ga_<container-id>', type: 'Cookie (Google Analytics 4)', purpose: 'Keeps the state of your current visit.', duration: '2 years (Google default)' },
]

function Table({ rows, caption }: { rows: Row[]; caption: string }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-bg-1 font-mono text-[0.65rem] tracking-[0.15em] text-text-2 uppercase">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Name</th>
            <th scope="col" className="px-4 py-3 font-medium">Type</th>
            <th scope="col" className="px-4 py-3 font-medium">Purpose</th>
            <th scope="col" className="px-4 py-3 font-medium">Duration</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.name} className="align-top">
              <td className="px-4 py-3 font-mono text-xs text-text-0">{r.name}</td>
              <td className="px-4 py-3 text-text-1">{r.type}</td>
              <td className="px-4 py-3 text-text-1">{r.purpose}</td>
              <td className="px-4 py-3 text-text-2">{r.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const sections: LegalSection[] = [
  {
    title: 'The short version',
    body: (
      <ul>
        <li>We set no advertising or tracking cookies.</li>
        <li>Google Analytics is used only if you accept it, and you can change your mind at any time.</li>
        <li>A few small browser storage items make the site work as expected. They never leave your device.</li>
        <li>Google Maps and the booking calendar load only when you click them.</li>
      </ul>
    ),
  },
  {
    title: 'Essential storage',
    body: (
      <>
        <p>These items are needed for the site to work the way you expect. They are not cookies and are never sent to our servers, but we list them for transparency.</p>
        <Table rows={essential} caption="Essential browser storage used by gozenforce.com" />
      </>
    ),
  },
  {
    title: 'Analytics cookies (optional)',
    body: (
      <>
        <p>
          If you accept analytics, Google Analytics 4 sets the cookies below to tell us which pages are useful and how visitors find us. Google Consent Mode keeps
          advertising storage denied either way. Without your consent these cookies are never set.
        </p>
        <Table rows={analytics} caption="Optional analytics cookies" />
      </>
    ),
  },
  {
    title: 'Third-party content you choose to load',
    body: (
      <ul>
        <li>
          <strong>Google Maps.</strong> Our office map is a placeholder until you click “Load the map”. Once loaded, Google may set its own cookies under Google’s privacy
          policy.
        </li>
        <li>
          <strong>Booking calendar.</strong> The scoping-call calendar on the contact page loads from our scheduling provider only when you open it, and that provider may
          set cookies needed to book a slot.
        </li>
        <li>
          <strong>Bot protection.</strong> If Cloudflare Turnstile is enabled on a form, it runs a security check that may use cookies or local storage strictly to tell
          people from bots.
        </li>
        <li>
          <strong>WhatsApp and social links.</strong> These take you to another site, which applies its own cookie policy.
        </li>
      </ul>
    ),
  },
  {
    title: 'Changing your choice',
    body: (
      <>
        <p>
          Use the button below, or the “Cookie settings” link in the footer, to change your analytics choice. Withdrawing consent stops analytics immediately and removes
          the Google Analytics cookies we can reach. You can also clear cookies and site data in your browser settings at any time.
        </p>
        <CookieSettingsInline />
      </>
    ),
  },
  {
    title: 'Questions',
    body: (
      <p>
        Email <a href={`mailto:${inbox.privacy}`}>{inbox.privacy}</a>. Our <Link href="/privacy">privacy policy</Link> explains how we handle personal data more generally.
      </p>
    ),
  },
]

const faqs = [
  { question: 'Does gozenforce.com use cookies?', answer: 'Only if you accept analytics. Without consent we set no cookies at all; the site uses a few local and session storage items that stay on your device to remember your choices.' },
  { question: 'Why do you use Google Analytics?', answer: 'To see which pages help visitors and which ones need work. We do not use it for advertising, and Google Consent Mode keeps advertising storage denied.' },
  { question: 'How do I withdraw consent?', answer: 'Click “Cookie settings” in the footer or on this page and switch analytics off. Analytics stops straight away and the Google Analytics cookies are removed.' },
]

export default function Page() {
  return (
    <LegalPage
      path="/cookies"
      eyebrow="Legal"
      title="Cookie policy"
      intro={<p>Exactly what gozenforce.com stores in your browser, why, and for how long. Analytics stays off unless you opt in.</p>}
      sections={sections}
      faqs={faqs}
    />
  )
}
