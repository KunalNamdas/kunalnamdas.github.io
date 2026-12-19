# Zenforce brand guide

## 1. Logo

### Concepts explored (`public/brand/concepts/`)

| Concept | Idea | Verdict |
|---|---|---|
| **A · Shield & strike** | A Z inside an outlined shield. Its diagonal is a red blade that cuts through the shield. | Strongest idea: offence + protection in one shape. The first draft failed because a long slash across a shield reads as a **"prohibited / no security"** sign. It was refined into the final mark. |
| B · Bracket Z | Two interlocking code brackets form a Z (red top, white bottom). | Clever "code" feel, but it drops the shield, so nothing says "security" at small sizes. It also reads as a generic dev-tool logo. |
| C · Hex monogram | A Z cut out of a solid red hexagon. | Very legible at 16px, but hexagons are overused in crypto and dev tooling and carry no protective meaning. |

### Final mark: refined concept A

A **solid red shield with the Z cut out of it (negative space)**. The Z's diagonal continues as a cut that leaves the shield through its **top-right corner**, so the shield is literally "struck".

Why it wins:
- **Meaning:** the shield is protection, the strike is offence, and the Z is the brand initial. That is the whole positioning, *offensive security, practical compliance*, in one glyph.
- **Legibility:** it is a solid silhouette, so it holds at 16px (favicon) and 24px (header). We tested renders at 256, 48 and 24px.
- **The cut detail is functional:** the severed top-right corner makes the shape unmistakable and avoids the generic-shield look.
- **One colour:** it works in brand red, white or black with no gradients, so it prints and embroiders cleanly.

### Wordmark

`ZENFORCE` is drawn as custom geometric uppercase outlines (paths, not a font), with a uniform 3.4-unit stroke on a 20-unit cap height and wide tracking (4.6 units). **Cut detail:** the Z's diagonal is a separate red blade with hairline gaps to the top and bottom bars, echoing the mark. It stays legible at a 24px total logo height.

### Files

| File | Use |
|---|---|
| `public/brand/logo-full.svg` | Default: red mark, white wordmark, on dark backgrounds |
| `public/brand/logo-full-on-light.svg` | Red mark, black wordmark, on light backgrounds |
| `public/brand/logo-white.svg` | All white, on red or photographic backgrounds |
| `public/brand/logo-mono.svg` | All black, for print, fax, embossing |
| `public/brand/logo-mark.svg` | Mark only (avatars, favicons, social) |
| `public/brand/wordmark.svg` | Wordmark only |
| `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `public/icons/*` | App and browser icons |
| `src/components/brand/Logo.tsx` | `<Logo>` / `<LogoMark>` with tone `brand`, `white` or `mono` |
| `src/components/brand/AnimatedLogo.tsx` | Draw-in on the first load of a session, red glow pulse on hover |

**Single source of truth:** all geometry lives in `src/components/brand/geometry.json`. After changing it, run `npm run brand:icons` to regenerate every SVG, PNG and ICO.

### Usage rules
- **Clear space:** at least the height of the Z's top bar × 2 on every side.
- **Minimum size:** full logo 24px tall on screen and 20mm wide in print. Mark only: 16px.
- Don't recolour the wordmark red, add effects or gradients, rotate it, or place the red mark on a red background (use `logo-white` there).

## 2. Colour

| Token | Hex | Role | Contrast on `#050505` |
|---|---|---|---|
| `--bg-0` | `#050505` | Page background | n/a |
| `--bg-1` | `#0B0B0D` | Sections | n/a |
| `--bg-2` | `#131316` | Cards | n/a |
| `--line` | `#232328` | Borders | n/a |
| `--text-0` | `#F5F5F7` | Headings | 19.3:1 |
| `--text-1` | `#A1A1AA` | Body | 8.0:1 |
| `--text-2` | `#8A8A94` | Meta/captions | 5.8:1 |
| `--red-500` | `#E10600` | Brand red: fills, buttons, large text | 4.1:1 (**large text only**) |
| `--red-400` | `#FF2E2E` | Hover, glow, **small red text** | 5.5:1 |
| `--red-700` | `#8B0000` | Deep accents, gradients | decorative only |
| `--success` | `#22C55E` | Only for "Fixed / Retested" | n/a |
| `--warning` | `#F59E0B` | Medium severity | n/a |

**Severity:** Critical `#E10600` · High `#FF5A1F` · Medium `#F59E0B` · Low `#3B82F6` · Info `#71717A`. Badge text uses lightened tints so it passes AA.

**Accessibility rules:**
- Red text smaller than 24px (or 18.66px bold) uses `--red-400`, never `--red-500`.
- White text on a `--red-500` button passes at 4.97:1.

**Texture:** a fixed noise grain at about 3.5% opacity, faint 56px grid lines under a radial mask, and soft radial red glows behind focal elements. Use these sparingly, never more than one glow per viewport.

## 3. Typography

| Role | Font | Weights |
|---|---|---|
| Display / headings | Space Grotesk | 500 · 600 · 700 |
| Body | Inter | variable |
| Code, terminal, labels | JetBrains Mono | 400 · 500 · 600 |

All three are self-hosted through `next/font` with `display: swap`. Headings use −0.02em tracking and balanced wrapping. Eyebrow labels are mono, uppercase, 0.2em tracking, in `--red-400`.

## 4. Motion principles
- **Fast and purposeful.** UI transitions take 0.2–0.4s, reveals 0.6–0.9s, all on the `expo.out` / `cubic-bezier(.16,1,.3,1)` curve.
- Animate **transform and opacity only**.
- Every effect turns off under `prefers-reduced-motion`: smooth scroll, cursor, parallax, 3D, glitch and canvases. Content always appears immediately.
- **The hero H1 is never animated in.** It is server-rendered and visible on the first paint (LCP).
- Canvases pause off-screen and when the tab is hidden. Device pixel ratio is capped at 1.5.

## 5. Voice
Confident, technical and plain-English. Short sentences. No fear-mongering and no buzzword soup. Every claim must be specific and verifiable (see the HONESTY RULES in the spec, section 6).
