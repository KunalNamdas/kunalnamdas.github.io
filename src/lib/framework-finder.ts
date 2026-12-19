/**
 * Framework Finder rules (spec 7.4). Pure and deterministic so it can be unit
 * tested and reused on /compliance and /tools/framework-finder.
 *
 * The output is guidance, not legal advice: every recommendation carries a
 * plain reason, and "required" is only used where a regulator or law applies
 * by sector or activity. Customer-driven frameworks are "expected".
 */

export type Industry =
  | 'fintech'
  | 'banking'
  | 'broking'
  | 'insurance'
  | 'healthcare'
  | 'saas'
  | 'ecommerce'
  | 'edtech'
  | 'manufacturing'
  | 'government'
  | 'other'
export type Market = 'india' | 'us' | 'eu-uk' | 'uae' | 'apac'
export type CustomerType = 'enterprise' | 'smb' | 'consumers' | 'government'
export type Payments = 'direct' | 'gateway' | 'none'
export type Health = 'us' | 'india' | 'none'
export type Ai = 'build' | 'use' | 'none'

export type Answers = {
  industry?: Industry
  markets: Market[]
  customers: CustomerType[]
  payments?: Payments
  health?: Health
  ai?: Ai
}

export type Level = 'Likely required' | 'Expected by customers' | 'Worth considering'
export type Recommendation = { id: string; name: string; href: string; level: Level; reason: string }

type Option<T extends string> = { value: T; label: string; hint?: string }
export type Question =
  | { id: 'industry'; title: string; help: string; multi: false; options: Option<Industry>[] }
  | { id: 'markets'; title: string; help: string; multi: true; options: Option<Market>[] }
  | { id: 'customers'; title: string; help: string; multi: true; options: Option<CustomerType>[] }
  | { id: 'payments'; title: string; help: string; multi: false; options: Option<Payments>[] }
  | { id: 'health'; title: string; help: string; multi: false; options: Option<Health>[] }
  | { id: 'ai'; title: string; help: string; multi: false; options: Option<Ai>[] }

export const questions: Question[] = [
  {
    id: 'industry',
    title: 'Which industry are you in?',
    help: 'Pick the closest match. Sector regulators drive most mandatory requirements in India.',
    multi: false,
    options: [
      { value: 'fintech', label: 'Fintech / payments', hint: 'Lending apps, wallets, payment aggregators' },
      { value: 'banking', label: 'Bank or NBFC' },
      { value: 'broking', label: 'Stockbroker, AMC or DP' },
      { value: 'insurance', label: 'Insurance', hint: 'Insurers, brokers, TPAs, aggregators' },
      { value: 'healthcare', label: 'Healthcare / health-tech' },
      { value: 'saas', label: 'SaaS / IT services' },
      { value: 'ecommerce', label: 'E-commerce / D2C' },
      { value: 'edtech', label: 'EdTech' },
      { value: 'manufacturing', label: 'Manufacturing / OT' },
      { value: 'government', label: 'Government or PSU' },
      { value: 'other', label: 'Something else' },
    ],
  },
  {
    id: 'markets',
    title: 'Where do you operate or sell?',
    help: 'Select all that apply.',
    multi: true,
    options: [
      { value: 'india', label: 'India' },
      { value: 'us', label: 'United States' },
      { value: 'eu-uk', label: 'EU or UK' },
      { value: 'uae', label: 'UAE / Middle East' },
      { value: 'apac', label: 'Singapore, Australia or wider APAC' },
    ],
  },
  {
    id: 'customers',
    title: 'Who are your customers?',
    help: 'Select all that apply. Enterprise buyers ask for certifications and reports.',
    multi: true,
    options: [
      { value: 'enterprise', label: 'Large enterprises' },
      { value: 'smb', label: 'Small and mid-size businesses' },
      { value: 'consumers', label: 'Consumers (B2C)' },
      { value: 'government', label: 'Government bodies' },
    ],
  },
  {
    id: 'payments',
    title: 'Do you handle card payments?',
    help: 'Card data in your systems brings PCI DSS into full scope.',
    multi: false,
    options: [
      { value: 'direct', label: 'Yes, card data touches our systems', hint: 'We store, process or transmit card numbers' },
      { value: 'gateway', label: 'Yes, through a hosted gateway', hint: 'Card entry happens on the gateway’s page or iframe' },
      { value: 'none', label: 'No card payments' },
    ],
  },
  {
    id: 'health',
    title: 'Do you handle health data?',
    help: 'Patient records, claims, prescriptions or diagnostic data.',
    multi: false,
    options: [
      { value: 'us', label: 'Yes, for US patients or providers' },
      { value: 'india', label: 'Yes, in India or elsewhere' },
      { value: 'none', label: 'No' },
    ],
  },
  {
    id: 'ai',
    title: 'Do you use AI?',
    help: 'LLMs, chatbots, RAG, agents or machine learning models.',
    multi: false,
    options: [
      { value: 'build', label: 'We build AI into our product' },
      { value: 'use', label: 'We use AI tools internally' },
      { value: 'none', label: 'Not yet' },
    ],
  },
]

export const emptyAnswers: Answers = { markets: [], customers: [] }

export function isAnswered(q: Question, a: Answers): boolean {
  const v = a[q.id]
  return Array.isArray(v) ? v.length > 0 : v !== undefined
}

const rank: Record<Level, number> = { 'Likely required': 0, 'Expected by customers': 1, 'Worth considering': 2 }

export function recommend(a: Answers): Recommendation[] {
  const out = new Map<string, Recommendation>()
  const add = (r: Recommendation) => {
    const prev = out.get(r.id)
    if (!prev || rank[r.level] < rank[prev.level]) out.set(r.id, r)
  }
  const india = a.markets.includes('india')
  const us = a.markets.includes('us')
  const eu = a.markets.includes('eu-uk')
  const enterprise = a.customers.includes('enterprise')
  const gov = a.customers.includes('government') || a.industry === 'government'
  const b2b = enterprise || a.customers.includes('smb')

  // Sector regulators (India)
  if (a.industry === 'banking')
    add({ id: 'rbi', name: 'RBI IT governance & cyber directions', href: '/compliance/rbi', level: 'Likely required', reason: 'Banks and NBFCs in the Middle Layer and above must run VA every 6 months and PT every 12 months on critical systems.' })
  if (a.industry === 'fintech')
    add({ id: 'rbi', name: 'RBI requirements (direct or via partners)', href: '/compliance/rbi', level: 'Expected by customers', reason: 'Regulated lending and payment partners push RBI security expectations down to fintechs, and some fintechs are regulated directly.' })
  if (a.industry === 'broking')
    add({ id: 'sebi', name: 'SEBI CSCRF', href: '/compliance/sebi-cscrf', level: 'Likely required', reason: 'SEBI regulated entities follow the August 2024 Cybersecurity and Cyber Resilience Framework, including VAPT and 3-month closure.' })
  if (a.industry === 'insurance')
    add({ id: 'irdai', name: 'IRDAI Cybersecurity Guidelines 2026', href: '/compliance/irdai', level: 'Likely required', reason: 'Insurers and intermediaries follow IRDAI’s information and cybersecurity guidelines, revised in 2026.' })

  // Horizontal Indian law
  if (india) {
    add({ id: 'cert-in', name: 'CERT-In Directions', href: '/compliance/cert-in', level: 'Likely required', reason: 'Body corporates in India must report specified incidents within 6 hours and keep ICT logs for 180 days in India.' })
    add({ id: 'dpdp', name: 'DPDP Act & Rules', href: '/compliance/dpdp-act', level: 'Likely required', reason: 'Processing digital personal data in India brings DPDP duties, including reasonable security safeguards and breach intimation.' })
  }

  // Activity-based
  if (a.payments === 'direct')
    add({ id: 'pci', name: 'PCI DSS v4.0.1', href: '/compliance/pci-dss', level: 'Likely required', reason: 'Storing, processing or transmitting card data puts your systems in PCI DSS scope, with quarterly scans and annual penetration tests.' })
  if (a.payments === 'gateway')
    add({ id: 'pci', name: 'PCI DSS (reduced scope)', href: '/compliance/pci-dss', level: 'Expected by customers', reason: 'Hosted gateways shrink scope, but your payment page scripts and acquirer’s SAQ still matter under v4.' })
  if (a.health === 'us')
    add({ id: 'hipaa', name: 'HIPAA Security Rule', href: '/compliance/hipaa', level: 'Likely required', reason: 'Handling PHI for US covered entities usually makes you a business associate, bound by a BAA and the Security Rule.' })
  if (eu)
    add({ id: 'gdpr', name: 'GDPR / UK GDPR', href: '/compliance/gdpr', level: 'Likely required', reason: 'Offering services to or monitoring people in the EU or UK brings Article 32 security and 72-hour breach notification.' })

  // Customer-driven assurance
  if (us && b2b)
    add({ id: 'soc2', name: 'SOC 2', href: '/compliance/soc-2', level: 'Expected by customers', reason: 'US B2B buyers routinely ask for a SOC 2 report from a licensed CPA firm during vendor review.' })
  if (enterprise || gov || a.industry === 'banking' || a.industry === 'insurance')
    add({ id: 'iso27001', name: 'ISO 27001:2022', href: '/compliance/iso-27001', level: 'Expected by customers', reason: 'Enterprise, government and regulated buyers in India and abroad commonly ask for an ISO 27001 certificate.' })
  if ((a.industry === 'fintech' || a.industry === 'saas') && enterprise)
    add({ id: 'soc1', name: 'SOC 1', href: '/compliance/soc-1', level: 'Worth considering', reason: 'If your service affects customers’ financial reporting (payroll, billing, payments), their auditors may ask for a SOC 1 report.' })
  if (gov)
    add({ id: 'cert-in-audit', name: 'CERT-In empanelled audit', href: '/compliance/cert-in', level: 'Expected by customers', reason: 'Government and PSU buyers often require audits by CERT-In empanelled organisations before go-live.' })

  // AI
  if (a.ai === 'build')
    add({ id: 'iso42001', name: 'ISO 42001 + LLM security testing', href: '/compliance/iso-42001', level: 'Worth considering', reason: 'Enterprise buyers are starting to ask how AI features are governed and tested; ISO 42001 gives a certifiable structure.' })
  if (a.ai === 'use')
    add({ id: 'ai-gov', name: 'AI governance policy', href: '/ai-security/ai-governance', level: 'Worth considering', reason: 'Internal AI use creates data-leakage and accountability risks that a short governance programme addresses.' })

  // Frameworks as umbrellas
  if (a.industry === 'manufacturing' || (us && enterprise))
    add({ id: 'nist', name: 'NIST CSF 2.0 profile', href: '/compliance/nist-csf', level: 'Worth considering', reason: 'A CSF 2.0 profile explains your programme in terms boards and US customers recognise, and covers OT as well as IT.' })
  if (b2b && out.size > 0)
    add({ id: 'vendor', name: 'Vendor risk programme', href: '/compliance/vendor-risk-assessment', level: 'Worth considering', reason: 'Most of the frameworks above hold you responsible for your own suppliers and processors.' })

  const list = [...out.values()].sort((x, y) => rank[x.level] - rank[y.level])
  // Always finish with the cheapest next step
  list.push({ id: 'gap', name: 'Multi-framework gap assessment', href: '/compliance/gap-assessment', level: 'Worth considering', reason: list.length > 1 ? 'Map these frameworks together in one review so overlapping controls are built once.' : 'A short gap assessment confirms what applies to you and what to do first.' })
  return list
}
