import { Document, Link, Page, Text, View } from '@react-pdf/renderer'
import { checklistItemCount, type Checklist } from '@/data/checklists'
import { PageChrome, PdfLogo, c, pdfText, s } from './brand'

/** Printable checklist with tick boxes and an owner/date column. */
export function ChecklistPdf({ list }: { list: Checklist }) {
  return (
    <Document title={`${list.title} — Zenforce`} author="Zenforce" subject={list.summary} creator="Zenforce" producer="Zenforce">
      <Page size="A4" style={s.page}>
        <PageChrome right="Security checklist" footerLeft={`${list.title} · gozenforce.com · free to use internally`} />
        <View style={{ backgroundColor: c.ink, borderRadius: 6, padding: 22, marginBottom: 14 }}>
          <PdfLogo height={16} word="#ffffff" bg={c.ink} />
          <Text style={{ color: c.red, fontSize: 7.5, letterSpacing: 1.6, marginTop: 22, fontFamily: 'Helvetica-Bold' }}>SECURITY CHECKLIST · {checklistItemCount(list)} CHECKS</Text>
          <Text style={{ color: '#fff', fontSize: 22, fontFamily: 'Helvetica-Bold', marginTop: 6, lineHeight: 1.25 }}>{pdfText(list.title)}</Text>
          <Text style={{ color: '#d4d4d8', fontSize: 9, marginTop: 8, lineHeight: 1.5 }}>{pdfText(list.summary)}</Text>
          <Text style={{ color: '#a1a1aa', fontSize: 8, marginTop: 10 }}>For: {pdfText(list.audience)}</Text>
        </View>
        <Text style={s.small}>
          How to use: tick each item that is in place with evidence, assign an owner and date to the rest, and repeat before every major release or audit.
        </Text>

        {list.sections.map((sec) => (
          <View key={sec.title} style={{ marginTop: 10 }}>
            <Text style={[s.h2, { borderBottomWidth: 1.5, borderBottomColor: c.red, paddingBottom: 3 }]} minPresenceAhead={60}>
              {pdfText(sec.title)}
            </Text>
            {sec.items.map((it) => (
              <View key={it} wrap={false} style={{ flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 5, borderBottomWidth: 0.5, borderBottomColor: c.line }}>
                <View style={{ width: 9, height: 9, borderWidth: 1, borderColor: c.ink2, borderRadius: 1.5, marginTop: 1.5, marginRight: 8 }} />
                <Text style={{ flex: 1, color: c.ink, fontSize: 9 }}>{pdfText(it)}</Text>
                <Text style={{ width: 90, fontSize: 7, color: c.ink3, textAlign: 'right' }}>Owner ______ Date ____</Text>
              </View>
            ))}
          </View>
        ))}

        <View style={[s.box, { marginTop: 16 }]} wrap={false}>
          <Text style={s.h3}>Based on</Text>
          {list.basedOn.map((b) => (
            <Link key={b.href} src={b.href} style={{ fontSize: 8.5, color: c.redDark, marginBottom: 2, textDecoration: 'none' }}>
              {pdfText(b.name)}
            </Link>
          ))}
          <Text style={[s.small, { marginTop: 6 }]}>
            A checklist is a starting point, not proof of security or compliance. Certificates come from accredited bodies, SOC reports from licensed CPA firms, and regulators decide compliance.
          </Text>
        </View>
        <View style={{ marginTop: 12, backgroundColor: c.redSoft, borderRadius: 4, padding: 10 }} wrap={false}>
          <Text style={{ color: c.ink, fontFamily: 'Helvetica-Bold' }}>Want an expert to check it for you?</Text>
          <Text style={{ marginTop: 2 }}>
            Zenforce tests these controls hands-on and gives you a report with proof and fixes. Book a free scoping call at{' '}
            <Link src="https://gozenforce.com/contact" style={{ color: c.redDark }}>
              gozenforce.com/contact
            </Link>
            .
          </Text>
        </View>
      </Page>
    </Document>
  )
}
