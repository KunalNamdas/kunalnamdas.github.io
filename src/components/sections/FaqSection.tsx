import { Accordion } from '@/components/ui/Accordion'
import { SectionHeading } from '@/components/ui/Section'
import { JsonLd } from '@/components/seo/JsonLd'
import { faqSchema } from '@/lib/schema'

type Faq = { question: string; answer: string }

/** FAQ accordion + FAQPage JSON-LD (answers in schema match the visible text exactly). */
export function FaqSection({ faqs, title = 'Questions we hear every week', id = 'faq' }: { faqs: Faq[]; title?: string; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative border-t border-line py-20 md:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title={<span id={`${id}-title`}>{title}</span>} description="Straight answers. If yours isn’t here, ask us on the scoping call." />
        </div>
        <div className="lg:col-span-8">
          <Accordion items={faqs.map((f) => ({ question: f.question, answer: f.answer }))} defaultOpen={0} />
        </div>
      </div>
      <JsonLd data={faqSchema(faqs)} />
    </section>
  )
}
