import { z } from 'zod'
import { countries, drivers, enquiryTopics, environments, scopeSizes, serviceOptions, timelines } from './lead-options'
import { downloadIds } from './downloads'

// Skip zod's `new Function` JIT probe: our CSP forbids eval, and the probe logs a CSP violation.
z.config({ jitless: true })

export { serviceOptions }

const name = z.string().trim().min(2, 'Please enter your name.').max(100)
const email = z.email('Please enter a valid work email.').trim().max(200)
/**
 * Honeypot (hidden from humans). Accepted by the schema so a bot that fills it
 * gets the same "success" response; the API then drops the submission silently.
 */
const website = z.string().max(500).optional()
const page = z.string().max(200).optional()
/** Cloudflare Turnstile token, verified server-side when TURNSTILE_SECRET_KEY is set */
const turnstileToken = z.string().max(2048).optional()

/** Shared by the client form and the API route (server-side validation is authoritative). */
export const shortLeadSchema = z.object({
  /** 'estimator' when sent by the VAPT cost estimator */
  form: z.enum(['short', 'estimator']).optional(),
  name,
  email,
  service: z.enum(serviceOptions, { error: 'Please choose a service.' }),
  message: z.string().trim().max(2000).optional(),
  website,
  page,
  turnstileToken,
})

export type ShortLead = z.infer<typeof shortLeadSchema>

/** Multi-step quote form on /contact: service → scope → timeline → contact. */
export const quoteLeadSchema = z.object({
  form: z.literal('quote'),
  services: z.array(z.enum(serviceOptions)).min(1, 'Choose at least one service.').max(serviceOptions.length),
  scopeSize: z.enum(scopeSizes, { error: 'Please choose an approximate size.' }),
  environment: z.enum(environments, { error: 'Please choose an environment.' }),
  drivers: z.array(z.enum(drivers)).max(drivers.length),
  scopeNotes: z.string().trim().max(1500).optional(),
  timeline: z.enum(timelines, { error: 'Please choose a timeline.' }),
  deadline: z.union([z.literal(''), z.iso.date('Please enter a valid date.')]).optional(),
  name,
  email,
  company: z.string().trim().min(2, 'Please enter your company.').max(120),
  role: z.string().trim().max(80).optional(),
  phone: z.union([z.literal(''), z.string().trim().regex(/^\+?[\d\s()-]{7,20}$/, 'Please enter a valid phone number.')]).optional(),
  country: z.enum(countries, { error: 'Please choose a country.' }),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true, { error: 'Please accept the privacy policy so we can reply.' }),
  website,
  page,
  turnstileToken,
})

export type QuoteLead = z.infer<typeof quoteLeadSchema>

/** Short enquiry (partners, careers, general). */
export const enquirySchema = z.object({
  form: z.literal('enquiry'),
  topic: z.enum(enquiryTopics),
  name,
  email,
  company: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, 'Please add a few words about what you need.').max(3000),
  website,
  page,
  turnstileToken,
})

export type Enquiry = z.infer<typeof enquirySchema>

/** Gated download form (name, work email, company) — see /api/download. */
export const downloadLeadSchema = z.object({
  name,
  email,
  company: z.string().trim().min(2, 'Please enter your company.').max(120),
  asset: z.enum(downloadIds),
  website,
  page,
  turnstileToken,
})

export type DownloadLead = z.infer<typeof downloadLeadSchema>
