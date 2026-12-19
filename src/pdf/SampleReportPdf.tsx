import { Document, Link, Page, Text, View, type TextProps } from '@react-pdf/renderer'
import {
  countBy,
  severityOrder,
  sevLabel,
  type Finding,
  type Mockup,
  type SampleReport,
  type Sev,
} from '@/data/sample-report'
import type { ReportEntry } from '@/data/sample-reports'
import { Bullets, PageChrome, PdfLogo, c, pdfText, s } from './brand'

/** Keeps code indentation: react-pdf trims leading spaces, non-breaking ones survive. */
const indent = (line: string) => line.replace(/^ +/, (m) => '\u00a0'.repeat(m.length))

/** Text with [[redacted]] segments drawn as solid bars. */
function R({ text, style }: { text: string; style?: TextProps['style'] }) {
  const parts = indent(pdfText(text)).split(/(\[\[[^\]]*\]\])/g)
  return (
    <Text style={style}>
      {parts.map((p, i) =>
        p.startsWith('[[') ? (
          <Text key={i} style={{ backgroundColor: '#8a8a94', color: '#8a8a94' }}>
            {p.slice(2, -2).replace(/./g, 'x')}
          </Text>
        ) : (
          p
        ),
      )}
    </Text>
  )
}

function Badge({ sev }: { sev: Sev }) {
  return (
    <Text
      style={{
        backgroundColor: c.sev[sev],
        color: '#fff',
        fontFamily: 'Helvetica-Bold',
        fontSize: 7,
        paddingHorizontal: 5,
        paddingVertical: 2,
        borderRadius: 2,
        textTransform: 'uppercase',
      }}
    >
      {sevLabel[sev]}
    </Text>
  )
}

function Chrome({ report }: { report: SampleReport }) {
  return (
    <PageChrome
      left={report.clientShort + ' (fictional)'}
      right={`${report.reportId} · SAMPLE`}
      footerLeft={`Confidential — SAMPLE report for a fictional company · ${report.reportId}`}
      watermark
    />
  )
}

function Section({
  num,
  title,
  children,
  breakBefore = true,
}: {
  num: string
  title: string
  children: React.ReactNode
  breakBefore?: boolean
}) {
  return (
    <View break={breakBefore}>
      <Text style={s.eyebrow}>{num}</Text>
      <Text style={s.h1}>{pdfText(title)}</Text>
      <View style={s.rule} />
      {children}
    </View>
  )
}

function Table({
  cols,
  rows,
  widths,
}: {
  cols: string[]
  rows: (string | React.ReactNode)[][]
  widths: number[]
}) {
  return (
    <View style={s.table}>
      <View style={s.tr}>
        {cols.map((h, i) => (
          <Text key={h} style={[s.th, { width: `${widths[i]}%` }]}>
            {h}
          </Text>
        ))}
      </View>
      {rows.map((r, i) => (
        <View key={i} style={[s.tr, i === rows.length - 1 ? { borderBottomWidth: 0 } : {}]} wrap={false}>
          {r.map((cell, j) => (
            <View key={j} style={[s.td, { width: `${widths[j]}%` }]}>
              {typeof cell === 'string' ? <Text>{pdfText(cell)}</Text> : cell}
            </View>
          ))}
        </View>
      ))}
    </View>
  )
}

function SevBars({ findings }: { findings: Finding[] }) {
  const counts = countBy(findings)
  const max = Math.max(...Object.values(counts), 1)
  return (
    <View style={[s.box, { flex: 1 }]}>
      <Text style={s.eyebrow}>Findings by risk</Text>
      {severityOrder.map((sev) => (
        <View key={sev} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 7 }}>
          <Text style={{ width: 48, fontSize: 8 }}>{sevLabel[sev]}</Text>
          <View style={{ flex: 1, height: 7, backgroundColor: c.soft, borderRadius: 3 }}>
            {counts[sev] > 0 && (
              <View
                style={{
                  width: `${(counts[sev] / max) * 100}%`,
                  height: 7,
                  backgroundColor: c.sev[sev],
                  borderRadius: 3,
                }}
              />
            )}
          </View>
          <Text style={{ width: 18, textAlign: 'right', fontFamily: 'Helvetica-Bold', color: c.ink }}>
            {counts[sev]}
          </Text>
        </View>
      ))}
    </View>
  )
}

function Heat({ findings }: { findings: Finding[] }) {
  const tint = (n: number) => (n >= 20 ? '#f9c9cc' : n >= 12 ? '#fde0c8' : n >= 6 ? '#fbefc4' : '#dce8fb')
  return (
    <View style={[s.box, { flex: 1 }]}>
      <Text style={s.eyebrow}>Risk heat-map</Text>
      <View style={{ flexDirection: 'row', marginTop: 8 }}>
        <View style={{ width: 14, justifyContent: 'center' }}>
          <Text
            style={{ fontSize: 6, color: c.ink3, transform: 'rotate(-90deg)', width: 80, marginLeft: -33 }}
          >
            BUSINESS IMPACT -&gt;
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          {[5, 4, 3, 2, 1].map((imp) => (
            <View key={imp} style={{ flexDirection: 'row' }}>
              {[1, 2, 3, 4, 5].map((lik) => {
                const here = findings.filter((f) => f.impact === imp && f.likelihood === lik)
                return (
                  <View
                    key={lik}
                    style={{
                      flex: 1,
                      height: 22,
                      margin: 1,
                      backgroundColor: tint(imp * lik),
                      borderRadius: 2,
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {here.map((f) => (
                      <Text
                        key={f.id}
                        style={{
                          fontSize: 6.5,
                          fontFamily: 'Helvetica-Bold',
                          color: c.ink,
                          marginHorizontal: 1,
                        }}
                      >
                        {f.id.replace('F-', '')}
                      </Text>
                    ))}
                  </View>
                )
              })}
            </View>
          ))}
          <Text style={{ fontSize: 6, color: c.ink3, textAlign: 'center', marginTop: 3 }}>
            LIKELIHOOD -&gt;
          </Text>
        </View>
      </View>
    </View>
  )
}

function MockupView({ m }: { m: Mockup }) {
  const frame = {
    borderWidth: 0.75,
    borderColor: '#27272a',
    borderRadius: 4,
    backgroundColor: '#111113',
    marginTop: 6,
  }
  const bar = (t: string) => (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1c1c1f',
        paddingHorizontal: 6,
        paddingVertical: 4,
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
      }}
    >
      <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: '#ff5f57', marginRight: 3 }} />
      <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: '#febc2e', marginRight: 3 }} />
      <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: '#28c840', marginRight: 8 }} />
      <R text={t} style={{ fontSize: 6.5, color: '#a1a1aa', fontFamily: 'Courier' }} />
    </View>
  )
  const code = (t: string, first: string) =>
    t
      .split('\n')
      .map((line, i) => (
        <R
          key={i}
          text={line || ' '}
          style={{
            fontFamily: 'Courier',
            fontSize: 6.8,
            color: i === 0 ? first : '#d4d4d8',
            lineHeight: 1.35,
          }}
        />
      ))
  switch (m.kind) {
    case 'terminal':
      return (
        <View style={frame} wrap={false}>
          {bar(m.title)}
          <View style={{ padding: 6 }}>
            {m.lines.map((line, i) => (
              <R
                key={i}
                text={line || ' '}
                style={{
                  fontFamily: 'Courier',
                  fontSize: 6.8,
                  color: line.startsWith('$ ') ? '#fca5a5' : '#d4d4d8',
                  lineHeight: 1.35,
                }}
              />
            ))}
          </View>
        </View>
      )
    case 'http':
      return (
        <View style={frame} wrap={false}>
          {bar('Intercepting proxy · request / response')}
          <View style={{ padding: 6 }}>
            <Text style={{ fontSize: 6, color: '#71717a', marginBottom: 2 }}>REQUEST</Text>
            {code(m.request, '#ffffff')}
            <Text style={{ fontSize: 6, color: '#71717a', marginTop: 6, marginBottom: 2 }}>RESPONSE</Text>
            {code(m.response, '#4ade80')}
          </View>
        </View>
      )
    case 'table':
      return (
        <View style={frame} wrap={false}>
          {bar(m.title)}
          <View style={{ padding: 6 }}>
            <View
              style={{
                flexDirection: 'row',
                borderBottomWidth: 0.5,
                borderBottomColor: '#3f3f46',
                paddingBottom: 2,
              }}
            >
              {m.columns.map((col) => (
                <Text key={col} style={{ flex: 1, fontFamily: 'Courier', fontSize: 6.8, color: '#a1a1aa' }}>
                  {col}
                </Text>
              ))}
            </View>
            {m.rows.map((r, i) => (
              <View
                key={i}
                style={{
                  flexDirection: 'row',
                  paddingVertical: 2,
                  backgroundColor: i === m.highlightRow ? '#4c0d12' : undefined,
                }}
              >
                {r.map((cell, j) => (
                  <R
                    key={j}
                    text={cell}
                    style={{ flex: 1, fontFamily: 'Courier', fontSize: 6.8, color: '#e4e4e7' }}
                  />
                ))}
              </View>
            ))}
          </View>
        </View>
      )
    case 'browser':
      return (
        <View style={frame} wrap={false}>
          {bar(m.url)}
          <View style={{ padding: 8 }}>
            <R text={m.heading} style={{ color: '#fff', fontFamily: 'Helvetica-Bold', fontSize: 8 }} />
            {m.lines.map((l) => (
              <R key={l} text={l} style={{ color: '#d4d4d8', fontSize: 7.5, marginTop: 2 }} />
            ))}
            {m.alert && (
              <View
                style={{
                  marginTop: 8,
                  alignSelf: 'center',
                  width: '70%',
                  backgroundColor: '#27272a',
                  borderRadius: 3,
                  padding: 6,
                }}
              >
                <Text style={{ color: '#fff', fontSize: 7 }}>{pdfText(m.alert)}</Text>
                <Text
                  style={{
                    alignSelf: 'flex-end',
                    marginTop: 4,
                    backgroundColor: c.red,
                    color: '#fff',
                    fontSize: 6.5,
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    borderRadius: 2,
                  }}
                >
                  OK
                </Text>
              </View>
            )}
          </View>
        </View>
      )
    case 'chat':
      return (
        <View style={frame} wrap={false}>
          {bar(m.title ?? 'Support assistant · dashboard widget')}
          <View style={{ padding: 8 }}>
            {m.messages.map((msg, i) => (
              <View
                key={i}
                style={{
                  alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '82%',
                  backgroundColor: msg.from === 'user' ? '#4c0d12' : '#27272a',
                  borderRadius: 5,
                  padding: 5,
                  marginTop: 4,
                }}
              >
                <R
                  text={msg.text}
                  style={{
                    color: '#f4f4f5',
                    fontSize: 7,
                    fontFamily: msg.from === 'bot' ? 'Courier' : 'Helvetica',
                  }}
                />
              </View>
            ))}
          </View>
        </View>
      )
  }
}

function FindingPage({ f, report }: { f: Finding; report: SampleReport }) {
  const statusColor = f.retest.status === 'Fixed' ? c.ok : f.retest.status === 'Open' ? c.warn : c.ink2
  return (
    <View break>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Text style={{ fontFamily: 'Helvetica-Bold', color: c.red, fontSize: 10 }}>{f.id}</Text>
        <Badge sev={f.risk} />
        <Text style={{ fontSize: 7.5, color: statusColor, fontFamily: 'Helvetica-Bold' }}>
          Retest: {f.retest.status}
        </Text>
      </View>
      <Text style={[s.h2, { fontSize: 14, marginTop: 6 }]}>{pdfText(f.title)}</Text>
      <View style={[s.table, { marginTop: 4 }]}>
        {[
          [
            'CVSS v4.0 base',
            f.cvss.vector.startsWith('CVSS:')
              ? `${f.cvss.score.toFixed(1)} (${sevLabel[f.cvss.severity]})`
              : 'Not scored',
          ],
          ['Vector', f.cvss.vector],
          [
            'Risk rating',
            `${sevLabel[f.risk]}${f.cvss.vector.startsWith('CVSS:') && f.cvss.severity !== f.risk ? ' (adjusted for business impact)' : ''}`,
          ],
          ['Affected asset', f.asset],
          ['Category', f.category],
        ].map(([k, v], i, arr) => (
          <View key={k} style={[s.tr, i === arr.length - 1 ? { borderBottomWidth: 0 } : {}]}>
            <Text style={[s.th, { width: '24%', textTransform: 'none' }]}>{k}</Text>
            <Text style={[s.td, { width: '76%' }, k === 'Vector' || k === 'Affected asset' ? s.mono : {}]}>
              {pdfText(v!)}
            </Text>
          </View>
        ))}
      </View>
      <Text style={s.h3}>Description</Text>
      <Text style={s.p}>{pdfText(f.description)}</Text>
      <View style={[s.box, { backgroundColor: c.soft, marginTop: 2 }]}>
        <Text style={{ fontSize: 8 }}>
          <Text style={{ fontFamily: 'Helvetica-Bold', color: c.ink }}>Risk rationale: </Text>
          {pdfText(f.riskRationale)}
        </Text>
      </View>
      <Text style={s.h3}>Proof of concept</Text>
      <Bullets items={f.poc.steps.map((x, i) => `${i + 1}. ${x}`)} marker="" />
      <MockupView m={f.poc.mockup} />
      <Text style={[s.small, { marginTop: 3 }]}>
        Mockup, sensitive values redacted: {pdfText(f.poc.caption)}
      </Text>
      <Text style={s.h3}>Impact</Text>
      <Text style={s.p}>{pdfText(f.impactText)}</Text>
      <Text style={s.h3}>Remediation</Text>
      <Bullets items={f.remediation} color={c.ok} />
      {f.code && (
        <View style={{ backgroundColor: '#111113', borderRadius: 4, padding: 8, marginTop: 6 }} wrap={false}>
          <Text style={{ fontSize: 6.5, color: '#a1a1aa', marginBottom: 4 }}>
            {pdfText(f.code.label)} · {f.code.lang}
          </Text>
          {f.code.snippet.split('\n').map((l, i) => (
            <Text key={i} style={{ fontFamily: 'Courier', fontSize: 7, color: '#e4e4e7', lineHeight: 1.35 }}>
              {indent(pdfText(l)) || ' '}
            </Text>
          ))}
        </View>
      )}
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 10 }} wrap={false}>
        <View style={{ flex: 1 }}>
          <Text style={s.h3}>References</Text>
          {f.references.map((r) => (
            <Link
              key={r.href}
              src={r.href}
              style={{ fontSize: 8, color: c.redDark, marginBottom: 2, textDecoration: 'none' }}
            >
              {pdfText(r.name)}
            </Link>
          ))}
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.h3}>Retest status · {report.retestDate}</Text>
          <Text style={{ fontSize: 8 }}>
            <Text style={{ fontFamily: 'Helvetica-Bold', color: statusColor }}>{f.retest.status}. </Text>
            {pdfText(f.retest.note)}
          </Text>
        </View>
      </View>
    </View>
  )
}

export function SampleReportPdf({ entry }: { entry: ReportEntry }) {
  const { report, findings } = entry
  const counts = countBy(findings)
  return (
    <Document
      title={`${report.title} — ${report.client}`}
      author="Kunal Namdas"
      subject="SAMPLE penetration test report for a fictional company"
      keywords={`sample VAPT report, ${entry.service} penetration test report, CVSS v4.0`}
      creator="Kunal Namdas"
      producer="kunalnamdas.github.io"
    >
      {/* Cover */}
      <Page size="A4" style={{ backgroundColor: c.ink, padding: 56, color: '#fff', fontFamily: 'Helvetica' }}>
        <Text style={[s.watermark, { color: c.red, opacity: 0.12, top: 360 }]}>SAMPLE</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <PdfLogo height={22} word="#ffffff" bg={c.ink} />
          <Text
            style={{
              fontSize: 7.5,
              color: c.red,
              borderWidth: 0.75,
              borderColor: c.red,
              paddingHorizontal: 6,
              paddingVertical: 3,
              letterSpacing: 1.5,
            }}
          >
            CONFIDENTIAL · SAMPLE
          </Text>
        </View>
        <View style={{ marginTop: 200 }}>
          <Text style={{ fontSize: 9, color: '#a1a1aa', letterSpacing: 2, textTransform: 'uppercase' }}>
            {report.title}
          </Text>
          <Text style={{ fontSize: 34, fontFamily: 'Helvetica-Bold', marginTop: 10, lineHeight: 1.15 }}>
            {pdfText(report.client)}
          </Text>
          <View style={{ height: 4, width: 64, backgroundColor: c.red, marginTop: 18 }} />
        </View>
        <View style={{ position: 'absolute', bottom: 56, left: 56, right: 56 }}>
          <View
            style={{ flexDirection: 'row', borderTopWidth: 0.75, borderTopColor: '#3f3f46', paddingTop: 14 }}
          >
            {[
              ['Report ID', report.reportId],
              ['Testing window', report.testWindow],
              ['Issued', report.reportDate],
              ['Retest', report.retestDate],
            ].map(([k, v]) => (
              <View key={k} style={{ flex: 1 }}>
                <Text
                  style={{ fontSize: 6.5, color: '#71717a', letterSpacing: 1.2, textTransform: 'uppercase' }}
                >
                  {k}
                </Text>
                <Text style={{ fontSize: 9, marginTop: 3 }}>{pdfText(v!)}</Text>
              </View>
            ))}
          </View>
          <Text style={{ fontSize: 7.5, color: '#a1a1aa', marginTop: 18 }}>
            {pdfText(
              `Classification: ${report.classification}. ${report.clientShort} is not a real company; all hosts use the reserved .example domain.`,
            )}
          </Text>
        </View>
      </Page>

      <Page size="A4" style={s.page}>
        <Chrome report={report} />

        <Section num="02" title="Document control" breakBefore={false}>
          <Table
            cols={['Version', 'Date', 'Change', 'By']}
            widths={[12, 18, 45, 25]}
            rows={report.versions.map((v) => [v.version, v.date, v.change, v.by])}
          />
          <Text style={s.h2}>Distribution</Text>
          <Table
            cols={['Recipient', 'Copy']}
            widths={[50, 50]}
            rows={report.distribution.map((d) => [d.role, d.copy])}
          />
          <Text style={s.h2}>Contents</Text>
          <Bullets
            marker=""
            items={[
              '01  Cover',
              '02  Document control',
              '03  Executive summary',
              '04  Scope and rules of engagement',
              '05  Methodology',
              '06  Risk rating',
              `07  Findings (F-01 to ${findings[findings.length - 1]!.id})`,
              '08  Remediation roadmap',
              '09  Retest letter',
            ]}
          />
          <View style={[s.box, { backgroundColor: c.redSoft, borderColor: c.redSoft, marginTop: 14 }]}>
            <Text style={{ fontSize: 8.5, color: c.redDark }}>
              {pdfText(
                `This is a SAMPLE report produced to show Kunal Namdas’s reporting format. ${report.clientShort} is fictional. Findings are illustrative and representative of typical findings for a ${entry.service} test; they do not describe any real organisation.`,
              )}
            </Text>
          </View>
        </Section>

        <Section num="03" title="Executive summary">
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={[s.box, { flex: 1, borderColor: c.sev.high }]}>
              <Text style={s.small}>OVERALL RISK AT TESTING</Text>
              <Text style={{ fontSize: 20, fontFamily: 'Helvetica-Bold', color: c.sev.high }}>
                {report.overallBefore}
              </Text>
            </View>
            <View style={[s.box, { flex: 1, borderColor: c.ok }]}>
              <Text style={s.small}>OVERALL RISK AFTER RETEST</Text>
              <Text style={{ fontSize: 20, fontFamily: 'Helvetica-Bold', color: c.ok }}>
                {report.overallAfter}
              </Text>
            </View>
          </View>
          {report.summary.map((p) => (
            <Text key={p.slice(0, 20)} style={[s.p, { marginTop: 4 }]}>
              {pdfText(p)}
            </Text>
          ))}
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }} wrap={false}>
            <SevBars findings={findings} />
            <Heat findings={findings} />
          </View>
          <Text style={s.h2}>Key recommendations</Text>
          <Bullets items={report.keyRecommendations.map((r, i) => `${i + 1}. ${r}`)} marker="" />
          <Text style={s.h2}>Findings at a glance</Text>
          <Text
            style={s.p}
          >{`${counts.critical} critical · ${counts.high} high · ${counts.medium} medium · ${counts.low} low · ${counts.info} informational`}</Text>
        </Section>

        <Section num="04" title="Scope and rules of engagement">
          <Table
            cols={['In-scope asset', 'Type']}
            widths={[42, 58]}
            rows={report.scope.inScope.map((a) => [
              <Text key="a" style={s.mono}>
                {a.asset}
              </Text>,
              a.type,
            ])}
          />
          <Text style={s.h2}>Out of scope</Text>
          <Bullets items={report.scope.outOfScope} color={c.ink3} />
          <Text style={s.h2}>Roles tested</Text>
          <Text style={s.p}>{report.scope.roles.join(' · ')}</Text>
          <Text style={s.h2}>Rules of engagement</Text>
          <Bullets items={report.scope.rules} />
        </Section>

        <Section num="05" title="Methodology">
          <Text style={s.p}>
            Testing was manual-first and followed recognised public standards. Automated tools supported
            coverage; every reported finding was verified by hand.
          </Text>
          <Table
            cols={['Standard', 'How it was used']}
            widths={[34, 66]}
            rows={report.methodology.map((m) => [
              <Link
                key="l"
                src={m.href}
                style={{
                  color: c.redDark,
                  textDecoration: 'none',
                  fontFamily: 'Helvetica-Bold',
                  fontSize: 8.5,
                }}
              >
                {m.name}
              </Link>,
              m.use,
            ])}
          />
          <Text style={s.h2}>Engagement phases</Text>
          <Table
            cols={['Phase', 'When', 'Activities']}
            widths={[24, 16, 60]}
            rows={report.phases.map((p) => [p.name, p.days, p.body])}
          />
          <Text style={s.h2}>Risk rating: CVSS v4.0 plus business impact</Text>
          <Text style={s.p}>{pdfText(report.rating.intro)}</Text>
          <Table
            cols={['Risk', 'CVSS v4.0', 'Meaning and fix window']}
            widths={[16, 16, 68]}
            rows={report.rating.bands.map((b) => [<Badge key="b" sev={b.sev} />, b.cvss, b.meaning])}
          />
        </Section>

        <Section num="07" title="Findings summary">
          <Table
            cols={['ID', 'Finding', 'Risk', 'CVSS', 'Retest']}
            widths={[9, 53, 14, 10, 14]}
            rows={findings.map((f) => [
              f.id,
              f.title,
              <Badge key="b" sev={f.risk} />,
              f.cvss.vector.startsWith('CVSS:') ? f.cvss.score.toFixed(1) : 'n/a',
              f.retest.status,
            ])}
          />
          <Text style={s.small}>
            CVSS v4.0 base scores computed with FIRST’s reference calculator logic. Risk adjusts for business
            impact; each finding explains any change.
          </Text>
        </Section>

        {findings.map((f) => (
          <FindingPage key={f.id} f={f} report={report} />
        ))}

        <Section num="08" title="Remediation roadmap">
          {report.roadmap.map((r, i) => (
            <View key={r.when} style={[s.box, { borderColor: c.red }]} wrap={false}>
              <Text style={s.eyebrow}>
                Phase {i + 1} · {r.when}
              </Text>
              <Text style={[s.h3, { marginTop: 3 }]}>{r.title}</Text>
              <Bullets items={r.items} />
            </View>
          ))}
        </Section>

        <Section num="09" title="Retest letter">
          <View style={[s.box, { borderColor: c.ok, padding: 18 }]}>
            <Text style={s.p}>
              {pdfText(
                `Kunal Namdas retested the findings reported in ${report.reportId} for ${report.client} on ${report.retestDate}, using the original proof-of-concept steps against the remediated environments. Results:`,
              )}
            </Text>
            <Table
              cols={['Finding', 'Risk', 'Status', 'Note']}
              widths={[10, 14, 18, 58]}
              rows={findings.map((f) => [
                f.id,
                sevLabel[f.risk],
                <Text
                  key="s"
                  style={{
                    fontFamily: 'Helvetica-Bold',
                    color: f.retest.status === 'Fixed' ? c.ok : f.retest.status === 'Open' ? c.warn : c.ink2,
                  }}
                >
                  {f.retest.status}
                </Text>,
                f.retest.note,
              ])}
            />
            <Text style={s.p}>
              {findings
                .filter((f) => f.risk === 'critical' || f.risk === 'high')
                .every((f) => f.retest.status === 'Fixed')
                ? 'All critical and high-risk findings are verified as remediated. '
                : 'Open items are listed above with their agreed fix dates. '}
              This letter confirms retest results at the date above only. It is not a certification of overall
              security, and new issues may arise as systems change.
            </Text>
            <Text style={{ marginTop: 20, fontFamily: 'Helvetica-Bold', color: c.ink }}>
              Kunal Namdas, engagement lead
            </Text>
            <Text style={s.small}>SAMPLE — not a real attestation</Text>
          </View>
          <View style={[s.box, { marginTop: 24, backgroundColor: c.soft, borderColor: c.soft }]}>
            <Text style={{ fontFamily: 'Helvetica-Bold', color: c.ink }}>
              Want this report for your own systems?
            </Text>
            <Text style={{ marginTop: 3 }}>
              Tell me what you are building at{' '}
              <Link src="https://kunalnamdas.github.io/contact" style={{ color: c.redDark }}>
                kunalnamdas.github.io/contact
              </Link>
              . You’ll get a scoped plan and a fixed quote, usually within 24 hours.
            </Text>
          </View>
        </Section>
      </Page>
    </Document>
  )
}
