# gozenforce.com

The marketing site for **Zenforce**, an offensive-security and compliance company in Pune, India.
It is built with Next.js 16 (App Router), React 19, strict TypeScript and Tailwind CSS 4.

The full specification is in `Zenforce-Website-Claude-Code-Prompt.md`, and brand rules are in `BRAND.md`.

## Requirements

- **Node.js 20.9+.** Node **22 LTS or 24 LTS is recommended.**
- On Node 20.15 the project builds only because Tailwind is pinned to `4.3.3`. Tailwind 4.3.4+ needs Node ≥ 20.19, because it loads an ESM-only dependency through `require()`.
- After upgrading Node, you can unpin with `npm i -D tailwindcss@latest @tailwindcss/postcss@latest`.

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint (flat config, Next core-web-vitals + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier, including Tailwind class sorting |
| `npm run brand:icons` | Regenerate all logo SVGs, PNGs and ICO files from `src/components/brand/geometry.json` |

## Environment variables

See `.env.example`. The one that matters on day one:

- **`SITE_ENV=production`** must be set on the **live** deployment only.
  - Any other value makes `robots.txt` disallow all crawling, which keeps preview and staging deployments out of Google.
  - **Forgetting it at launch blocks indexing.** It is on the launch checklist.
  - It is read at **build time**, because `robots.txt` is generated as a static file. Set it in the environment that runs `next build`, not only at runtime, and rebuild after changing it.

## Where things live

```
src/
  config/site.ts      ALL business facts (NAP, phone, emails, certifications, clients, stats…)
  config/nav.ts       Mega-menu, mobile menu and footer links
  config/routes.ts    Registry of built pages → XML sitemaps + HTML sitemap
  app/                Routes (App Router)
  components/
    brand/            Logo, AnimatedLogo, geometry.json
    ui/               Button, Card, Badge, Accordion, Tabs, Input, Modal, Icon, Section…
    motion/           Reveal, SplitReveal, Magnetic, SpotlightCard, BorderBeam, CountUp,
                      Marquee, Scramble, Typewriter, TiltCard, Cursor, SmoothScroll,
                      ScrollProgress, PageTransition
    backgrounds/      Grid + scan line, noise, red glow, radar, particles, matrix rain
    layout/           Header (mega-menu), MobileMenu, MobileBottomBar, Footer
    seo/              JsonLd, Breadcrumbs
  lib/                seo.ts (metadata helper), schema.ts (JSON-LD), og.tsx, security-headers.ts,
                      redirects.ts (301 map), gsap.ts, utils.ts
public/brand/         Logo files + concepts
```

`/styleguide` shows every component. It is `noindex` and kept out of the sitemap.

## Honesty rules (spec section 6)

- Client logos, stats, testimonials, certifications, team, reviews and pricing come only from `src/config/site.ts`. They all **default to empty**.
- Sections fed by that data **render only when it exists**.
- `<DevPlaceholder>` marks those slots in development and renders nothing in production.

## Adding a page

1. Create the route in `src/app/...` and export `metadata` with `pageMetadata({ title, description, path })` from `src/lib/seo.ts`.
   - Titles: 60 characters or fewer.
   - Descriptions: 140–160 characters. Development builds warn when either is out of range.
2. Add `<Breadcrumbs items={[...]} />`.
3. Register the path in `src/config/routes.ts` so it appears in the sitemap.

## Security headers

They are set in `src/lib/security-headers.ts` and applied in `next.config.ts`:

- CSP, HSTS (preload-ready), X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP and CORP.
- The CSP is **static**, so pages stay statically generated and CDN-cached.
- Trade-off: `script-src` includes `'unsafe-inline'`, because the App Router emits inline RSC scripts. Nonces would remove it but force every page into dynamic rendering. This will be reviewed in Phase 8.

## Deploy (Vercel)

1. Import the repository in Vercel. The framework preset is Next.js.
2. Set the environment variables, including `SITE_ENV=production` for the production environment only.
3. Add the domain `gozenforce.com` and enable HTTPS. HSTS is already sent.
