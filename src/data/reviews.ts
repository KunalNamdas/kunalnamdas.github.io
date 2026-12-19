/**
 * Client reviews, copied word for word from what clients wrote (platform reviews,
 * thank-you emails, a review Kunal shared on LinkedIn). Clients are not named:
 * reviews on the freelance platform are anonymous, and the emails were private.
 * Screenshots stay offline; only the words are published.
 *
 * Deliberately NOT marked up as schema.org Review / AggregateRating: Google treats
 * reviews a site publishes about itself as self-serving and ignores or penalises them.
 */

import type { MediaImage } from '@/config/site'

export type ReviewArea = 'ai' | 'web' | 'api' | 'cloud' | 'network' | 'remediation'

export type Review = {
  quote: string
  /** What the engagement was, in the client's or platform's words */
  project: string
  /** Who the client is, without naming them */
  client: string
  /** Where the words come from */
  source: 'platform' | 'email' | 'linkedin'
  /** Star rating, if the source shows one */
  rating?: number
  /** e.g. "Sep – Nov 2026" */
  when?: string
  /** Skills the client endorsed, if any */
  tags?: string[]
  areas: ReviewArea[]
  /** Screenshot of the original, with client names, emails and domains blurred */
  image?: MediaImage
  /** Shown larger on the home page */
  featured?: boolean
}

export const sourceLabel: Record<Review['source'], string> = {
  platform: 'Verified client review',
  email: 'From a client’s thank-you email',
  linkedin: 'Client feedback',
}

export const reviews: Review[] = [
  {
    quote:
      'Kunal and team were excellent for this project, understanding my requirements closely and offering impartial advice with multiple options on how to best proceed. The work was completed diligently and to a high standard, as well as remediation guidelines, and the remediation work that followed the initial pentest. Highly recommended, and I will hire again.',
    project: 'Pentest remediation checks',
    image: {
      src: '/media/review-pentest-remediation.webp',
      alt: 'Original 5-star client review: Pentest remediation checks',
      w: 1111,
      h: 515,
    },
    client: 'Client, network penetration test and remediation',
    source: 'platform',
    rating: 5,
    when: 'Jul – Oct 2026',
    tags: ['Committed to quality', 'Solution oriented', 'Clear communicator', 'Detail oriented'],
    areas: ['network', 'remediation', 'web'],
    featured: true,
  },
  {
    quote: 'Very fast response time, thorough security reviews, I highly recommend working with Kunal.',
    project: 'Pre-launch product review: AI agent security testing',
    image: {
      src: '/media/review-ai-agent.webp',
      alt: 'Original 5-star client review: Pre-launch product review, AI agent security testing',
      w: 1033,
      h: 450,
    },
    client: 'Client, AI agent product before launch',
    source: 'platform',
    rating: 5,
    when: 'Sep – Nov 2026',
    tags: ['Security testing', 'Security assessment', 'NIST Cybersecurity Framework'],
    areas: ['ai'],
  },
  {
    quote:
      'The focus on our healthcare APIs was exactly what we needed. You guys didn’t just scratch the surface; you found the critical stuff that actually mattered. We’ve gone through your report and have now fixed all those vulnerabilities.',
    project: 'Two-month API and web application security audit',
    image: {
      src: '/media/email-hospital.webp',
      alt: 'Thank-you email from a hospital after an API and web security audit (sender details blurred)',
      w: 772,
      h: 448,
    },
    client: 'Hospital, healthcare',
    source: 'email',
    areas: ['api', 'web'],
  },
  {
    quote:
      'Absolutely brilliant team to work with - they did everything on time and to a very high standard, open communication and precise in their report. I will hire again 100%. They have been excellent communicators and very helpful when indicating the possible service that I would require from them. I recommend 100% and will hire again for the second round of work that I have lined up for them. 5* service.',
    project: 'Certified penetration tester for a web app',
    image: {
      src: '/media/review-web-app.webp',
      alt: 'Original 5-star client review: Certified penetration tester for a web app',
      w: 1127,
      h: 772,
    },
    client: 'Client, web application',
    source: 'platform',
    rating: 5,
    when: 'May – Jul 2026',
    areas: ['web'],
  },
  {
    quote:
      'I had a great experience working with Kunal. I needed a Pen test report, and he did in 1 day. I will hire him again :)',
    project: 'VAPT of an AWS serverless application',
    client: 'Client, AWS serverless application',
    source: 'linkedin',
    areas: ['cloud', 'api'],
  },
  {
    quote:
      'We were particularly impressed by the depth of the audit and the team’s ability to identify the most critical vulnerabilities within our application.',
    project: 'Full penetration test of a company website',
    image: {
      src: '/media/email-website.webp',
      alt: 'Appreciation email for a web application security assessment (sender details blurred)',
      w: 720,
      h: 378,
    },
    client: 'Company in India, web application',
    source: 'email',
    areas: ['web'],
  },
  {
    quote: 'Kunal delivered quality work, we will continue to work with him',
    project: 'Penetration test',
    image: {
      src: '/media/review-pen-tester.webp',
      alt: 'Original 5-star client review: Kunal delivered quality work',
      w: 960,
      h: 205,
    },
    client: 'Client, penetration test',
    source: 'platform',
    rating: 5,
    when: 'Jun 2026',
    areas: ['web'],
  },
]

/** Reviews for a service area first, then the rest, so every page shows something relevant. */
export function reviewsFor(areas: ReviewArea[], n = 3): Review[] {
  const hit = reviews.filter((r) => r.areas.some((a) => areas.includes(a)))
  const rest = reviews.filter((r) => !hit.includes(r))
  return [...hit, ...rest].slice(0, n)
}

export const ratedReviews = reviews.filter((r) => r.rating != null)

/** The client video testimonial (self-hosted, loaded only when played). */
export const videoTestimonial = {
  src: '/media/client-testimonial.mp4',
  name: 'Alasdair Harris',
  role: 'Founder, LingoTeach.ai',
  title: 'Client video testimonial',
}
