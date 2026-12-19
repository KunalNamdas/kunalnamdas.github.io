/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  KUNAL NAMDAS: SINGLE SOURCE OF TRUTH FOR PERSONAL / PROFESSIONAL FACTS
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  HONESTY RULES:
 *  • Never invent certifications, clients, testimonials, awards or statistics.
 *  • Lists default to EMPTY and unconfirmed scalars to null. Sections that read
 *    them render ONLY when real data exists (see `has()` at the bottom).
 *  • Facts waiting for confirmation are tracked in docs/FACTS.md.
 */

/* ───────────────────────────── Types ───────────────────────────── */

export type Certification = {
  /** e.g. "CEH Master" */
  name: string
  issuer: string
  /** Year earned, e.g. 2024 */
  year?: number
  credentialId?: string
  /** Public verification URL (strongly recommended) */
  verifyUrl?: string
  /** Path under /public, e.g. /images/real/certs/ceh.svg */
  badge?: string
}

export type Achievement = {
  kind: 'press' | 'recognition' | 'training'
  title: string
  /** Who gave it, e.g. "NASA Vulnerability Disclosure Program" */
  issuer: string
  detail: string
  /** e.g. "Jan 2025" */
  date?: string
  /** Public proof, if any */
  url?: string
  urlLabel?: string
  /** Photos or scans, pre-optimised in /public/media */
  images?: MediaImage[]
}

export type MediaImage = {
  src: string
  alt: string
  w: number
  h: number
  /** CSS object-position for cropped thumbnails, e.g. 'center 60%' */
  pos?: string
}

export type Testimonial = {
  quote: string
  name: string
  title: string
  company: string
  /** Must be true: written approval to publish this quote with attribution */
  approved: true
}

export type Stat = {
  value: number
  suffix?: string
  decimals?: number
  label: string
  /** Where the number comes from, kept for audits */
  source: string
}

export type ExperienceItem = {
  role: string
  company: string
  /** e.g. "Jul 2023" */
  start: string
  /** e.g. "Present" */
  end: string
  location?: string
  summary: string
  highlights: string[]
}

export type EducationItem = {
  degree: string
  school: string
  start: string
  end: string
}

/* ───────────────────────────── Data ───────────────────────────── */

export const site = {
  /* Identity */
  name: 'Kunal Namdas',
  /** Short brand mark used in the logo */
  initials: 'KN',
  /** Person-site: no registered entity */
  legalName: null as string | null,
  jobTitle: 'Offensive Security Specialist | AI & LLM Security Researcher',
  tagline: 'Securing AI. Simulating adversaries. Strengthening digital defenses.',
  heroLine: 'I break AI systems, APIs and networks before real attackers do.',
  description:
    'Kunal Namdas is an Offensive Security Specialist and AI & LLM Security Researcher: AI/LLM pentesting, AI red teaming, agentic AI, RAG and MCP security, and web, API and cloud pentesting.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://kunalnamdas.github.io',
  /** Areas of expertise (schema.org knowsAbout) */
  knowsAbout: [
    'AI Security',
    'LLM Security',
    'AI Red Teaming',
    'Prompt Injection',
    'Agentic AI Security',
    'Model Context Protocol (MCP) Security',
    'RAG Security',
    'OWASP Top 10 for LLM Applications',
    'MITRE ATLAS',
    'Red Teaming',
    'Adversary Simulation',
    'Active Directory Security',
    'Penetration Testing',
    'Web Application Security',
    'API Security',
    'Cloud Security',
    'Network Security',
  ],

  /** Region only. A person-site never publishes a street address. */
  location: { locality: null as string | null, region: 'Maharashtra', country: 'IN', countryName: 'India' },
  /** Engagements are delivered remotely, worldwide */
  areaServed: ['Worldwide (remote)'],

  /** [CONFIRM] phone / WhatsApp stay null unless Kunal wants them public */
  phone: null as string | null,
  whatsapp: null as string | null,

  email: {
    /** [CONFIRM] public contact inbox (docs/FACTS.md) */
    general: 'kunaalnamdas@gmail.com',
    /** Used in /.well-known/security.txt and /responsible-disclosure */
    security: null as string | null,
  },

  /** Optional booking link (Cal.com / Calendly). Null hides the "Book a call" button. */
  bookingUrl: (process.env.NEXT_PUBLIC_CAL_LINK || null) as string | null,

  hours: {
    timezone: 'Asia/Kolkata',
    servedTimezones: ['IST', 'GST', 'GMT/BST', 'EST/EDT', 'AEST', 'SGT'],
  },

  promises: {
    /** Reply time shown near contact options */
    replyWithinBusinessHours: 24,
    freeRetest: true,
    ndaBeforeScoping: true,
  },

  socials: {
    linkedin: 'https://www.linkedin.com/in/kunalnamdas/' as string | null,
    github: 'https://github.com/KunalNamdas' as string | null,
    youtube: 'https://www.youtube.com/@Computer.Comrades' as string | null,
    x: 'https://x.com/kunaalnamdas' as string | null,
    instagram: 'https://instagram.com/computer.comrades' as string | null,
  },
  handles: { x: '@kunaalnamdas', github: 'KunalNamdas' },

  /* Trust data: EMPTY until confirmed in docs/FACTS.md */
  certifications: [
    {
      name: 'Certified Red Team Operations Management (CRTOM)',
      issuer: 'Red Team Leaders',
      year: 2025,
      verifyUrl: 'https://courses.redteamleaders.com/exam-completion/60bd777531e99c2b',
    },
  ] as Certification[],
  achievements: [
    {
      kind: 'press',
      title: 'Featured article in MCCIA Sampada magazine',
      issuer: 'MCCIA Sampada, June 2026 (pages 36–38)',
      detail:
        '“GCCs are India’s Crown Jewels, and Attackers Know it”: my article on why Global Capability Centres are prime targets, what penetration tests keep finding there (broken access control, legacy authentication, cloud misconfiguration) and why AI security has to become its own discipline.',
      date: 'Jun 2026',
      url: 'https://drive.google.com/file/d/1G_x0BeqG4FX1L_fygAmXy6LiP5I4K-0v/view',
      urlLabel: 'Read the article (PDF)',
      images: [
        {
          src: '/media/sampada-feature.webp',
          alt: 'Kunal Namdas featured in MCCIA Sampada magazine, June 2026',
          w: 1000,
          h: 1000,
        },
        {
          src: '/media/sampada-article.webp',
          alt: 'First page of the Sampada article “GCCs are India’s Crown Jewels, and Attackers Know it” by Kunal Namdas',
          w: 1185,
          h: 802,
        },
      ],
    },
    {
      kind: 'recognition',
      title: 'Letter of appreciation from NASA',
      issuer: 'NASA Vulnerability Disclosure Program',
      detail:
        'Recognised by NASA’s Office of the Chief Information Officer for finding a vulnerability and reporting it responsibly through NASA’s Vulnerability Disclosure Policy, as an independent security researcher.',
      date: 'Jan 2025',
      images: [
        {
          src: '/media/nasa-letter-framed.webp',
          alt: 'Framed NASA letter of appreciation to Kunal Namdas, dated January 27, 2025',
          w: 800,
          h: 1173,
          pos: 'center 55%',
        },
        {
          src: '/media/nasa-letter.webp',
          alt: 'NASA Vulnerability Disclosure Program letter of appreciation, signed by NASA OCIO',
          w: 800,
          h: 922,
        },
      ],
    },
    {
      kind: 'training',
      title: 'Cybersecurity awareness training for police officers',
      issuer: 'Police cybersecurity and awareness training sessions',
      detail:
        'Delivered interactive cybersecurity awareness sessions for police officers with NuageCX, including a session on the dark web.',
      images: [
        {
          src: '/media/police-training-group.webp',
          alt: 'Kunal Namdas with police officers after a dark web awareness session',
          w: 1200,
          h: 900,
        },
        {
          src: '/media/police-training-session.webp',
          alt: 'Kunal Namdas presenting the police cybersecurity and awareness training',
          w: 800,
          h: 1066,
        },
      ],
    },
  ] as Achievement[],
  testimonials: [] as Testimonial[],
  stats: [
    {
      value: 350,
      suffix: '+',
      label: 'Penetration tests and security assessments',
      source: 'Kunal’s own count, stated on LinkedIn (2026)',
    },
    {
      value: 5,
      decimals: 1,
      suffix: '★',
      label: 'Rating on every rated client review',
      source: 'src/data/reviews.ts (platform reviews)',
    },
    {
      value: 14,
      label: 'Open-source security projects',
      source: 'src/data/projects.ts (public GitHub repos)',
    },
    {
      value: 100,
      suffix: '%',
      label: 'Findings manually verified',
      source: 'Working practice (service promise)',
    },
  ] as Stat[],
  experience: [] as ExperienceItem[],
  education: [
    {
      degree: "Bachelor's Degree in Computer Engineering",
      school: "Mauli Group of Institutions' College of Engineering and Technology, Shegaon",
      start: '2020',
      end: '2023',
    },
    {
      degree: 'Diploma in Computer Engineering',
      school: 'Siddhivinayak Technical Campus, Shegaon',
      start: '2016',
      end: '2020',
    },
  ] as EducationItem[],

  /** Responsible disclosure (/responsible-disclosure and /.well-known/security.txt). */
  disclosure: {
    acknowledgeBusinessDays: 3,
    pgpKeyUrl: null as string | null,
    acknowledgements: [] as { name: string; date: string; url?: string }[],
  },

  legal: {
    lastUpdated: '2026-12-19',
  },
} as const

/* ───────────────────────────── Helpers ───────────────────────────── */

/** True when a config value holds real data (non-null, non-empty). */
export function has<T>(value: T | null | undefined | readonly unknown[]): boolean {
  if (value == null) return false
  if (Array.isArray(value)) return value.length > 0
  if (typeof value === 'string') return value.trim().length > 0
  return true
}

export const isProduction = process.env.NODE_ENV === 'production'

export function whatsappLink(message?: string): string | null {
  if (!site.whatsapp) return null
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${site.whatsapp}${text}`
}

export function mailtoLink(subject?: string): string {
  return `mailto:${site.email.general}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
}

/** Inboxes with fallbacks, so pages never render an empty address. */
export const inbox = {
  privacy: site.email.general,
  security: site.email.security ?? site.email.general,
}

/** All non-null social profile URLs (schema.org sameAs). */
export function socialUrls(): string[] {
  return Object.values(site.socials).filter((u): u is string => Boolean(u))
}
