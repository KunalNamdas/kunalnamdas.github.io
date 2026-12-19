import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import { Logo, LogoMark } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Badge, LiveBadge, SeverityBadge, type Severity } from '@/components/ui/Badge'
import { Card, CardBody, CardTitle } from '@/components/ui/Card'
import { Accordion } from '@/components/ui/Accordion'
import { Tabs } from '@/components/ui/Tabs'
import { Checkbox, Field, Input, Select, Textarea } from '@/components/ui/Input'
import { Container, Eyebrow, SectionHeading } from '@/components/ui/Section'
import { Icon, iconNames } from '@/components/ui/Icon'
import { DevPlaceholder } from '@/components/ui/DevPlaceholder'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { SplitReveal } from '@/components/motion/SplitReveal'
import { Magnetic } from '@/components/motion/Magnetic'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { BorderBeam } from '@/components/motion/BorderBeam'
import { TiltCard } from '@/components/motion/TiltCard'
import { CountUp } from '@/components/motion/CountUp'
import { Marquee } from '@/components/motion/Marquee'
import { Scramble } from '@/components/motion/Scramble'
import { Typewriter } from '@/components/motion/Typewriter'
import { GridBackground, RadarSweep, RedGlow } from '@/components/backgrounds/Backgrounds'
import { ParticleField } from '@/components/backgrounds/ParticleField'
import { MatrixRain } from '@/components/backgrounds/MatrixRain'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { LogoReplay, ModalDemo } from './Demos'

export const metadata: Metadata = {
  title: 'Styleguide',
  robots: { index: false, follow: false },
}

const colors = [
  ['--bg-0', '#050505', 'Page background'],
  ['--bg-1', '#0B0B0D', 'Sections'],
  ['--bg-2', '#131316', 'Cards'],
  ['--line', '#232328', 'Borders'],
  ['--text-0', '#F5F5F7', 'Headings · 19.3:1'],
  ['--text-1', '#A1A1AA', 'Body · 8.0:1'],
  ['--text-2', '#8A8A94', 'Meta · 5.8:1'],
  ['--red-500', '#E10600', 'Brand red · large text/fills only'],
  ['--red-400', '#FF2E2E', 'Hover/glow · 5.5:1 small text OK'],
  ['--red-700', '#8B0000', 'Deep accents'],
  ['--success', '#22C55E', 'Fixed / Retested only'],
  ['--warning', '#F59E0B', 'Medium severity'],
] as const

const severities: Severity[] = ['critical', 'high', 'medium', 'low', 'info']

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line py-14">
      <h2 className="mb-8 font-mono text-sm tracking-[0.2em] text-red-400 uppercase">{title}</h2>
      {children}
    </section>
  )
}

const toc = ['brand', 'colour', 'type', 'buttons', 'badges', 'cards', 'forms', 'disclosure', 'icons', 'motion', 'backgrounds', 'seo', 'honesty']

export default function StyleguidePage() {
  // Internal design reference: never served on the live site
  if (process.env.SITE_ENV === 'production') notFound()
  return (
    <div className="pt-[calc(var(--header-h)+3rem)] pb-24">
      <Container>
        <Breadcrumbs items={[{ name: 'Styleguide', path: '/styleguide' }]} />
        <SectionHeading
          as="h1"
          className="mt-6"
          eyebrow="Design system · v1"
          title="Zenforce styleguide"
          description="Every token, component and motion primitive in one place. This page is noindex and excluded from the sitemap."
        />
        <nav aria-label="Styleguide sections" className="mt-8 flex flex-wrap gap-2">
          {toc.map((t) => (
            <a key={t} href={`#${t}`} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-text-1 capitalize hover:border-red-400/60 hover:text-text-0">
              {t}
            </a>
          ))}
        </nav>

        {/* ───────── Brand ───────── */}
        <Block id="brand" title="01 · Brand">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="grid min-h-40 place-items-center"><Logo className="h-12" /></Card>
            <Card className="grid min-h-40 place-items-center bg-white"><Logo tone="mono" className="h-12 text-bg-0" /></Card>
            <Card className="grid min-h-40 place-items-center bg-red-500"><Logo tone="white" className="h-12" /></Card>
            <Card className="flex min-h-40 items-center justify-center gap-8">
              <LogoMark className="h-16 w-16" />
              <LogoMark className="h-8 w-8" />
              <LogoMark className="h-6 w-6" />
              <span className="font-mono text-xs text-text-2">64 · 32 · 24px</span>
            </Card>
          </div>
          <div className="mt-8"><LogoReplay /></div>
          <h3 className="mt-12 mb-4 text-lg">Explored concepts</h3>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              ['concept-a-shield-strike.svg', 'A · Shield & strike (first draft, slash read as a "no" sign)'],
              ['concept-b-bracket-z.svg', 'B · Bracket Z'],
              ['concept-c-hex-monogram.svg', 'C · Hex monogram'],
            ].map(([f, label]) => (
              <figure key={f} className="rounded-2xl border border-line bg-bg-2 p-4">
                <Image src={`/brand/concepts/${f}`} alt={`Zenforce logo ${label}`} width={256} height={256} className="mx-auto h-32 w-32" unoptimized />
                <figcaption className="mt-3 text-center text-xs text-text-2">{label}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-sm text-text-2">The final mark refines A: a solid shield with the Z cut out and the strike leaving through the top-right corner. Rationale in BRAND.md.</p>
        </Block>

        {/* ───────── Colour ───────── */}
        <Block id="colour" title="02 · Colour">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {colors.map(([token, hex, note]) => (
              <div key={token} className="overflow-hidden rounded-xl border border-line">
                <div className="h-20" style={{ background: hex }} />
                <div className="bg-bg-1 p-3">
                  <p className="font-mono text-xs text-text-0">{token}</p>
                  <p className="font-mono text-xs text-text-2">{hex}</p>
                  <p className="mt-1 text-xs text-text-1">{note}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {severities.map((s) => <SeverityBadge key={s} severity={s} />)}
          </div>
        </Block>

        {/* ───────── Type ───────── */}
        <Block id="type" title="03 · Typography">
          <div className="space-y-6">
            <p className="font-mono text-xs text-text-2">Display: Space Grotesk 500–700</p>
            <p className="font-display text-6xl font-bold text-text-0">Tested against real attacks.</p>
            <h2 className="text-4xl font-bold">H2: Built for regulated India</h2>
            <h3 className="text-2xl font-semibold">H3: What we test</h3>
            <p className="font-mono text-xs text-text-2">Body: Inter</p>
            <p className="max-w-2xl text-lg">Body large. Plain-English findings your developers can fix and your auditors can trust. Short sentences, no buzzword soup.</p>
            <p className="max-w-2xl">Body. Every finding includes proof, business impact, a fix and a retest.</p>
            <p className="font-mono text-xs text-text-2">Code: JetBrains Mono</p>
            <p className="font-mono text-sm text-text-0">GET /api/v1/loans/48213 HTTP/1.1 → 200 OK</p>
            <Eyebrow>Eyebrow label</Eyebrow>
            <p className="text-4xl font-bold"><span className="text-gradient-red">Gradient emphasis</span></p>
          </div>
        </Block>

        {/* ───────── Buttons ───────── */}
        <Block id="buttons" title="04 · Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic><Button arrow>Get a Free Scoping Call</Button></Magnetic>
            <Button variant="ghost">View Sample Report</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="link" href="/styleguide#buttons">Text link</Button>
            <Button size="sm">Small</Button>
            <Button size="lg" arrow>Large</Button>
            <Button disabled>Disabled</Button>
          </div>
          <p className="mt-4 text-sm text-text-2">Primary buttons: shine sweep and glow on hover. Wrap in &lt;Magnetic&gt; for the magnetic pull (mouse only).</p>
        </Block>

        {/* ───────── Badges ───────── */}
        <Block id="badges" title="05 · Badges">
          <div className="flex flex-wrap items-center gap-3">
            <LiveBadge />
            <LiveBadge label="Scanning" />
            <Badge>Default</Badge>
            <Badge variant="red">New · Most requested</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="success">Fixed · Retested</Badge>
            <Badge variant="warning">In progress</Badge>
          </div>
        </Block>

        {/* ───────── Cards ───────── */}
        <Block id="cards" title="06 · Cards">
          <Stagger className="grid gap-6 md:grid-cols-3">
            <StaggerItem>
              <Card className="h-full">
                <CardTitle>Static card</CardTitle>
                <CardBody>Base surface for content blocks.</CardBody>
              </Card>
            </StaggerItem>
            <StaggerItem>
              <SpotlightCard className="h-full">
                <Icon name="api" className="h-7 w-7 text-red-400" />
                <CardTitle className="mt-4">Spotlight card</CardTitle>
                <CardBody>A red radial glow follows your cursor.</CardBody>
              </SpotlightCard>
            </StaggerItem>
            <StaggerItem>
              <SpotlightCard beam className="h-full">
                <Badge variant="red">New</Badge>
                <CardTitle className="mt-4">Spotlight + border beam</CardTitle>
                <CardBody>An animated conic border, CSS only.</CardBody>
              </SpotlightCard>
            </StaggerItem>
            <StaggerItem>
              <TiltCard>
                <Card className="h-full">
                  <CardTitle>3D tilt (max 6°)</CardTitle>
                  <CardBody>Mouse only; resets on leave.</CardBody>
                </Card>
              </TiltCard>
            </StaggerItem>
            <StaggerItem>
              <BorderBeam className="h-full bg-bg-2 p-6">
                <CardTitle>BorderBeam wrapper</CardTitle>
                <CardBody>Any content, any radius.</CardBody>
              </BorderBeam>
            </StaggerItem>
          </Stagger>
        </Block>

        {/* ───────── Forms ───────── */}
        <Block id="forms" title="07 · Form controls">
          <form className="grid max-w-3xl gap-5 md:grid-cols-2" aria-label="Form controls demo">
            <Field id="sg-name" label="Full name" required>
              <Input id="sg-name" placeholder="Priya Sharma" autoComplete="name" />
            </Field>
            <Field id="sg-email" label="Work email" required hint="We reply within 4 business hours.">
              <Input id="sg-email" type="email" placeholder="priya@company.com" aria-describedby="sg-email-hint" />
            </Field>
            <Field id="sg-service" label="Service">
              <Select id="sg-service" defaultValue="">
                <option value="" disabled>Choose a service</option>
                <option>Web application pentest</option>
                <option>API pentest</option>
                <option>LLM penetration testing</option>
              </Select>
            </Field>
            <Field id="sg-err" label="Company" error="Please enter your company name.">
              <Input id="sg-err" aria-invalid="true" aria-describedby="sg-err-error" />
            </Field>
            <div className="md:col-span-2">
              <Field id="sg-msg" label="What should we test?">
                <Textarea id="sg-msg" placeholder="2 web apps, 1 public API, AWS account…" />
              </Field>
            </div>
            <div className="md:col-span-2">
              <Checkbox label="NDA before scoping. I'd like an NDA sent first." />
            </div>
          </form>
        </Block>

        {/* ───────── Disclosure ───────── */}
        <Block id="disclosure" title="08 · Accordion · Tabs · Modal">
          <div className="grid gap-10 lg:grid-cols-2 [&>*]:min-w-0">
            <Accordion
              defaultOpen={0}
              items={[
                { question: 'What is the difference between VAPT and a penetration test?', answer: 'A vulnerability assessment finds and ranks known weaknesses broadly; a penetration test manually exploits them to prove real impact. VAPT combines both.' },
                { question: 'Does a pentest make us compliant?', answer: 'No. A pentest is evidence for many frameworks, but compliance also needs policies, controls and an audit by an accredited body.' },
                { question: 'Do you retest after fixes?', answer: 'Yes. One retest of reported findings is included.' },
              ]}
            />
            <div className="space-y-8">
              <Tabs
                items={[
                  { label: 'Proof', content: <Card><CardBody>Request/response evidence showing the access-control bypass.</CardBody></Card> },
                  { label: 'Fix', content: <Card><CardBody>Enforce object ownership server-side on every request.</CardBody></Card> },
                  { label: 'Retest', content: <Card><CardBody><Badge variant="success">Fixed · Retested</Badge></CardBody></Card> },
                ]}
              />
              <ModalDemo />
            </div>
          </div>
        </Block>

        {/* ───────── Icons ───────── */}
        <Block id="icons" title="09 · Icons (24px grid, 1.5px stroke)">
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-10">
            {iconNames.map((n) => (
              <div key={n} className="flex flex-col items-center gap-2 rounded-xl border border-line bg-bg-2 p-3">
                <Icon name={n} className="h-6 w-6 text-text-0" />
                <span className="font-mono text-[0.6rem] text-text-2">{n}</span>
              </div>
            ))}
          </div>
        </Block>

        {/* ───────── Motion ───────── */}
        <Block id="motion" title="10 · Motion primitives">
          <div className="grid gap-10 lg:grid-cols-2 [&>*]:min-w-0">
            <div className="space-y-8">
              <div>
                <p className="mb-2 font-mono text-xs text-text-2">SplitReveal (GSAP SplitText): lines and chars</p>
                <SplitReveal as="h3" className="text-4xl font-bold">Find your weaknesses before attackers do.</SplitReveal>
                <SplitReveal as="p" type="chars" className="mt-3 font-display text-2xl text-red-400">Offensive security.</SplitReveal>
              </div>
              <div>
                <p className="mb-2 font-mono text-xs text-text-2">Scramble / glitch on hover</p>
                <p className="text-3xl font-bold">
                  Stop the <Scramble text="attackers" className="text-red-400" /> before the <Scramble text="breach" className="text-red-400" />.
                </p>
              </div>
              <div>
                <p className="mb-2 font-mono text-xs text-text-2">CountUp (demo values, not business stats)</p>
                <div className="flex gap-10 font-display text-5xl font-bold text-text-0">
                  <CountUp to={7} suffix="-step" />
                  <CountUp to={100} suffix="%" />
                  <CountUp to={24} suffix="h" />
                </div>
              </div>
              <Reveal>
                <Card><CardBody>Reveal: fades and rises once on scroll.</CardBody></Card>
              </Reveal>
            </div>
            <div className="space-y-8">
              <div className="overflow-hidden rounded-2xl border border-line bg-bg-1">
                <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="ml-3 font-mono text-xs text-text-2">zenforce: terminal (fictional demo data)</span>
                </div>
                <Typewriter
                  className="min-h-56 p-4"
                  lines={[
                    { text: '$ zenforce scan --target api.example.test', className: 'text-text-0' },
                    { text: '› enumerating endpoints… 48 found', className: 'text-text-1', instant: true, pause: 500 },
                    { text: '[CRITICAL] BOLA on GET /v1/loans/{id}', className: 'text-[#ff4d4d]', instant: true },
                    { text: '[HIGH]     JWT accepted with alg=none', className: 'text-sev-high', instant: true },
                    { text: '[MEDIUM]   Missing rate limit on /otp/verify', className: 'text-sev-medium', instant: true },
                    { text: '› manual verification queued', className: 'text-text-1', instant: true },
                  ]}
                />
              </div>
              <div>
                <p className="mb-3 font-mono text-xs text-text-2">Marquee (standards strip)</p>
                <Marquee label="Standards we test against" duration={30}>
                  {['OWASP', 'NIST', 'PTES', 'CVSS v4.0', 'ISO 27001', 'SOC 2', 'PCI DSS', 'DPDP'].map((s) => (
                    <span key={s} className="font-display text-xl font-semibold whitespace-nowrap text-text-2">{s}</span>
                  ))}
                </Marquee>
              </div>
              <p className="text-sm text-text-2">
                Global (live on this page): Lenis smooth scroll, custom cursor (desktop), red scroll-progress bar, a red curtain page transition on route change, and the AnimatedLogo in the header. All are disabled under prefers-reduced-motion.
              </p>
            </div>
          </div>
        </Block>

        {/* ───────── Backgrounds ───────── */}
        <Block id="backgrounds" title="11 · Backgrounds">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              ['Grid + scan line', <GridBackground key="g" />],
              ['Radar sweep', <div key="r" className="absolute inset-0 grid place-items-center"><RadarSweep className="w-56" /></div>],
              ['Hex particle field (canvas)', <ParticleField key="p" density={0.0004} />],
              ['Matrix rain (canvas, use sparingly)', <MatrixRain key="m" />],
            ].map(([label, node]) => (
              <div key={label as string} className="relative h-64 overflow-hidden rounded-2xl border border-line bg-bg-1">
                {node}
                <p className="absolute bottom-3 left-4 font-mono text-xs text-text-1">{label}</p>
              </div>
            ))}
            <div className="relative h-64 overflow-hidden rounded-2xl border border-line bg-bg-1 md:col-span-2">
              <RedGlow className="top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2" />
              <p className="absolute bottom-3 left-4 font-mono text-xs text-text-1">Red glow · noise grain (fixed overlay, whole site)</p>
            </div>
          </div>
        </Block>

        {/* ───────── SEO ───────── */}
        <Block id="seo" title="12 · SEO components">
          <Breadcrumbs items={[{ name: 'Services', path: '/cybersecurity' }, { name: 'Penetration testing', path: '/cybersecurity/penetration-testing' }, { name: 'API', path: '/cybersecurity/penetration-testing/api' }]} />
          <p className="mt-4 text-sm text-text-2">Breadcrumbs render visible navigation plus BreadcrumbList JSON-LD. Organization and WebSite schema are in the root layout and emit only fields that exist in site.ts.</p>
        </Block>

        {/* ───────── Honesty ───────── */}
        <Block id="honesty" title="13 · Honesty guard">
          <p className="mb-4 max-w-2xl text-sm">
            Sections fed by client logos, stats, testimonials or certifications render only when real data exists in <code className="font-mono text-text-0">src/config/site.ts</code>. In development they show this marker; in production they render nothing.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <DevPlaceholder label="CLIENT_LOGO" />
            <DevPlaceholder label="TESTIMONIAL" />
            <DevPlaceholder label="TEAM_CERTIFICATION" />
          </div>
        </Block>
      </Container>
    </div>
  )
}
