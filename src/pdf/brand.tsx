import { Font, G, Path, StyleSheet, Svg, Text, View } from '@react-pdf/renderer'
import geometry from '@/components/brand/geometry.json'

// No automatic hyphenation (it splits words such as "reports" in headings)
Font.registerHyphenationCallback((word) => [word])

/** Print palette: black and red on white, matching the site brand. */
export const c = {
  ink: '#0b0b0d',
  ink2: '#3f3f46',
  ink3: '#71717a',
  line: '#e4e4e7',
  paper: '#ffffff',
  soft: '#f6f6f7',
  red: '#e11d2a',
  redDark: '#9f1239',
  redSoft: '#fde8ea',
  sev: { critical: '#b91c1c', high: '#ea580c', medium: '#ca8a04', low: '#2563eb', info: '#71717a' } as Record<
    string,
    string
  >,
  ok: '#15803d',
  warn: '#b45309',
}

/**
 * The PDF uses the built-in Helvetica/Courier (WinAnsi), so characters
 * outside that set are mapped to safe equivalents.
 */
export function pdfText(s: string): string {
  return s
    .replace(/₹\s?/g, 'INR ')
    .replace(/≈/g, '~')
    .replace(/→/g, '->')
    .replace(/←/g, '<-')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/[✓✔]/g, 'v')
    .replace(/ /g, ' ')
}

const { mark, wordmark, full } = geometry

/** Shield mark + wordmark. The mask cut-outs are drawn as strokes in the background colour. */
export function PdfLogo({
  height = 18,
  word = c.ink,
  bg = c.paper,
}: {
  height?: number
  word?: string
  bg?: string
}) {
  const [, , vw, vh] = full.viewBox.split(' ').map(Number) as [number, number, number, number]
  return (
    <Svg viewBox={full.viewBox} style={{ height, width: (height * vw) / vh }}>
      <Path d={mark.shield} fill={c.red} />
      <Path d={mark.bars} stroke={bg} strokeWidth={mark.cutWidth} fill="none" />
      <Path d={mark.slash} stroke={bg} strokeWidth={mark.cutWidth} fill="none" />
      <G transform={`translate(${full.wordmarkX} ${full.wordmarkY}) scale(${full.wordmarkScale})`}>
        {wordmark.letters.map((l, i) => (
          <G key={i} transform={`translate(${l.x} 0)`}>
            {l.parts.map((p, j) => {
              const col = 'accent' in p && p.accent ? c.red : word
              return p.mode === 'fill' ? (
                <Path key={j} d={p.d} fill={col} />
              ) : (
                <Path key={j} d={p.d} fill="none" stroke={col} strokeWidth={wordmark.stroke} />
              )
            })}
          </G>
        ))}
      </G>
    </Svg>
  )
}

export const s = StyleSheet.create({
  page: {
    paddingTop: 64,
    paddingBottom: 56,
    paddingHorizontal: 48,
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    color: c.ink2,
    lineHeight: 1.5,
    backgroundColor: c.paper,
  },
  header: {
    position: 'absolute',
    top: 22,
    left: 48,
    right: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.75,
    borderBottomColor: c.line,
    paddingBottom: 8,
  },
  headerText: { fontSize: 7.5, color: c.ink3, letterSpacing: 0.6 },
  footer: {
    position: 'absolute',
    bottom: 22,
    left: 48,
    right: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 7.5,
    color: c.ink3,
    borderTopWidth: 0.75,
    borderTopColor: c.line,
    paddingTop: 8,
  },
  watermark: {
    position: 'absolute',
    top: 330,
    left: 40,
    fontSize: 120,
    fontFamily: 'Helvetica-Bold',
    color: c.red,
    opacity: 0.07,
    transform: 'rotate(-30deg)',
    letterSpacing: 12,
  },
  eyebrow: {
    fontSize: 7.5,
    fontFamily: 'Helvetica-Bold',
    color: c.red,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  h1: { fontSize: 22, fontFamily: 'Helvetica-Bold', color: c.ink, marginTop: 6, marginBottom: 6 },
  h2: { fontSize: 13, fontFamily: 'Helvetica-Bold', color: c.ink, marginTop: 16, marginBottom: 6 },
  h3: { fontSize: 10.5, fontFamily: 'Helvetica-Bold', color: c.ink, marginTop: 12, marginBottom: 4 },
  p: { marginBottom: 6 },
  small: { fontSize: 8, color: c.ink3 },
  mono: { fontFamily: 'Courier', fontSize: 8 },
  rule: { height: 3, width: 40, backgroundColor: c.red, marginTop: 6, marginBottom: 14 },
  bulletRow: { flexDirection: 'row', marginBottom: 3 },
  bullet: { width: 12, color: c.red },
  table: { borderWidth: 0.75, borderColor: c.line, borderRadius: 3, marginTop: 6, marginBottom: 8 },
  tr: { flexDirection: 'row', borderBottomWidth: 0.75, borderBottomColor: c.line },
  th: {
    padding: 5,
    fontSize: 7.5,
    fontFamily: 'Helvetica-Bold',
    color: c.ink3,
    backgroundColor: c.soft,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  td: { padding: 5, fontSize: 8.5 },
  box: {
    borderWidth: 0.75,
    borderColor: c.line,
    borderRadius: 4,
    padding: 10,
    marginTop: 6,
    marginBottom: 6,
  },
})

/** Header, footer and (for the sample report) the "SAMPLE" watermark, repeated on every content page. */
export function PageChrome({
  left,
  right,
  footerLeft,
  watermark = false,
}: {
  left?: string
  right: string
  footerLeft: string
  watermark?: boolean
}) {
  return (
    <>
      {watermark && (
        <Text fixed style={s.watermark}>
          SAMPLE
        </Text>
      )}
      <View fixed style={s.header}>
        <PdfLogo height={13} />
        <Text style={s.headerText}>{pdfText(left ? `${left}  ·  ${right}` : right)}</Text>
      </View>
      <View fixed style={s.footer}>
        <Text>{pdfText(footerLeft)}</Text>
        {/* No render-prop page numbers: react-pdf 4.x re-resolves dynamic nodes on every page and compounds lineHeight */}
        <Text>kunalnamdas.github.io</Text>
      </View>
    </>
  )
}

export function Bullets({
  items,
  color = c.red,
  marker = '•',
}: {
  items: string[]
  color?: string
  marker?: string
}) {
  return (
    <View>
      {items.map((it, i) => (
        <View key={i} style={s.bulletRow} wrap={false}>
          <Text style={[s.bullet, { color }]}>{marker}</Text>
          <Text style={{ flex: 1 }}>{pdfText(it)}</Text>
        </View>
      ))}
    </View>
  )
}
