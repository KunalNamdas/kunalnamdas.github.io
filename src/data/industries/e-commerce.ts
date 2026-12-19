import type { IndustryContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const ecommerce: IndustryContent = {
  path: '/industries/e-commerce',
  keyword: 'e-commerce security testing',
  name: 'E-commerce',
  meta: {
    title: 'E-commerce Security Testing | Checkout & API | Zenforce',
    description: 'E-commerce security testing for D2C brands and marketplaces: checkout and coupon abuse, payment-page scripts for PCI DSS v4, account takeover and API testing.',
  },
  contactService: 'Web application pentest',
  hero: {
    eyebrow: 'Industries · E-commerce',
    title: 'E-commerce security testing from cart to checkout',
    highlight: 'cart to checkout',
    intro:
      'Online stores lose money to logic flaws long before they lose it to sophisticated hackers. E-commerce security testing covers coupon and pricing abuse, account takeover, order APIs, seller portals and the third-party scripts on your payment page that PCI DSS v4 now expects you to control. We test it all, and explain the business impact in rupees.',
    facts: [
      { label: 'Top risk', value: 'Logic & coupon abuse' },
      { label: 'Card data', value: 'PCI DSS 6.4.3 / 11.6.1' },
      { label: 'Customer data', value: 'DPDP Act' },
      { label: 'Peak readiness', value: 'Before sale events' },
    ],
  },
  overview: {
    title: 'Where e-commerce security testing finds the losses',
    body: [
      'E-commerce platforms are built for speed: frequent releases, promotions launched overnight, dozens of marketing and analytics scripts, and integrations with payment gateways, logistics partners and marketplaces. Each change is a chance for a pricing check to move client-side, an API to trust a parameter it should not, or a script to load on the checkout page without review.',
      'The losses are often direct. Coupon stacking, negative quantities, price manipulation and refund abuse can drain margins quietly. Account takeover through weak OTP or password-reset flows leads to stolen wallet balances and loyalty points. Skimming scripts injected into payment pages steal card data, which is why PCI DSS v4 added requirements to inventory and authorise payment-page scripts and detect unauthorised changes.',
      'Customer data adds regulatory risk. Addresses, phone numbers and order histories are personal data under the DPDP Act, and leaks quickly become public. Sale events raise the stakes further, because both traffic and attacker interest peak at the same time.',
    ],
    glance: [
      { label: 'Scope', value: 'Storefront, checkout, order APIs, seller and admin portals' },
      { label: 'Key tests', value: 'Pricing logic, ATO, payment-page scripts' },
      { label: 'Card rules', value: 'PCI DSS v4.0.1' },
      { label: 'Timing', value: 'Before major sale events' },
    ],
  },
  regulations: {
    title: 'Rules that apply to online stores',
    intro: 'Most stores use hosted payment pages, but scope rarely drops to zero.',
    items: [
      reg.pci('Even with a hosted gateway, scripts on pages that load the payment form fall under requirements 6.4.3 and 11.6.1 in v4.', 'If applicable'),
      reg.dpdp('Customer personal data needs reasonable security safeguards; breaches must be intimated.', 'Mandatory'),
      reg.certIn('Six-hour incident reporting and 180-day log retention in India.', 'Mandatory'),
      reg.gdpr('Applies if you sell to customers in the EU or UK.', 'If applicable'),
    ],
  },
  attackPaths: {
    title: 'How attackers profit from online stores',
    intro: 'Paths we test on every e-commerce engagement.',
    paths: [
      { title: 'Coupon and price manipulation', steps: ['Apply a coupon, then change cart contents', 'Tamper with price or quantity in the order API', 'Check out at a fraction of the price'], impact: 'Direct revenue loss' },
      { title: 'Payment-page skimming', steps: ['Compromise a third-party script vendor', 'Inject a skimmer into checkout', 'Exfiltrate card details'], impact: 'Card data breach' },
      { title: 'Account takeover', steps: ['Abuse OTP rate limits on login', 'Take over high-value accounts', 'Spend wallet and loyalty balances'], impact: 'Customer losses and complaints' },
    ],
  },
  priorities: {
    title: 'What to test first',
    intro: 'Highest return for online retailers.',
    items: [
      { title: 'Checkout and pricing logic', body: 'Coupons, quantities, refunds and gift cards.' },
      { title: 'Payment-page scripts', body: 'Inventory, authorisation and change detection.' },
      { title: 'Login and OTP', body: 'Rate limits, reset flows and session handling.' },
      { title: 'Order and customer APIs', body: 'IDOR on orders, addresses and invoices.' },
      { title: 'Seller and admin portals', body: 'Privilege escalation and data export.' },
      { title: 'Bot resilience', body: 'Inventory hoarding and scraping controls.' },
    ],
  },
  services: {
    title: 'Recommended services for e-commerce',
    intro: 'Best scheduled ahead of peak season.',
    items: [
      card(svc.web, 'Storefront, checkout and admin testing with a logic focus.'),
      card(svc.api, 'Order, cart and customer APIs.'),
      card(svc.mobile, 'Shopping app testing.'),
      card({ href: '/compliance/pci-dss', label: 'PCI DSS compliance' }, 'Payment-page script controls and scope review.'),
      card({ href: '/compliance/dpdp-act', label: 'DPDP Act readiness' }, 'Customer data mapping and safeguards.'),
      card(svc.cloud, 'Cloud and CDN configuration.'),
    ],
  },
  caseStudy: cases.checkout,
  faqs: [
    { question: 'Do we need PCI DSS if we use a payment gateway?', answer: 'Usually yes, with reduced scope. If your page loads or redirects to the payment form, PCI DSS v4 requirements on payment-page scripts can apply. Your acquirer confirms the validation type.' },
    { question: 'When should an e-commerce site be tested?', answer: 'At least annually, after major checkout or promotion changes, and ideally a few weeks before major sale events.' },
    { question: 'Do you test coupon and pricing abuse?', answer: 'Yes. Business-logic testing of carts, coupons, refunds and loyalty is a core part of our e-commerce engagements.' },
    { question: 'Can you test marketplace seller portals?', answer: 'Yes, including cross-seller data access and privilege escalation.' },
  ],
  posts: [posts.pciV4, posts.apiChecklist, posts.dpdpChecklist],
  references: [
    { name: 'PCI SSC — Document Library (PCI DSS v4.0.1)', href: 'https://www.pcisecuritystandards.org/document_library/' },
    { name: 'PIB — DPDP Rules notified', href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Protect your margins before the next',
    highlight: 'sale',
    suffix: '.',
    description: 'Tell us about your store, apps and payment setup. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/pci-dss.ts (v4.0.1, req. 6.4.3), dpdp-act.ts and cert-in.ts.
 * - PCI DSS v4.0.1 req. 6.4.3 (payment page script inventory/authorisation/integrity) and 11.6.1 (change- and
 *   tamper-detection for payment pages), both future-dated to 31 March 2025 and now in effect.
 *   https://www.pcisecuritystandards.org/document_library/
 */
