# GOLDORA

A premium, responsive jewelry storefront built with Next.js, React, JavaScript, and Tailwind CSS.

## Run locally

### Requirements

- Node.js 20.9 or newer
- npm 10 or newer

```bash
npm ci
npm run dev
```

Next.js will start on `http://localhost:3000`.

### Canonical site URL

Canonical links, Open Graph/Twitter metadata, `sitemap.xml`, `robots.txt`, and structured data use `NEXT_PUBLIC_SITE_URL`. The local fallback is `http://localhost:3000` for preview validation. Before public deployment, set it to the site's full public HTTPS origin (without a path); see `.env.example`.

## Routes

- `/` — campaign homepage with categories, featured pieces, gift editing, brand story, and atelier CTA
- `/collection` — full jewelry collection
- `/collection/necklaces`, `/collection/rings`, `/collection/earrings`, `/collection/bracelets` — category pages
- `/product/[slug]` — demo product detail pages
- `/journal/choosing-gold-jewelry-as-a-gift` — SEO editorial gift guide
- `/customize` — atelier landing page with links to both designers and gift packaging
- `/customize/bracelet` — interactive bracelet designer with live SVG preview
- `/customize/name-necklace` — interactive name necklace designer with live SVG preview
- `/customize/gift` — step-by-step gift box, engraving, gift card, and final package designer

## Project structure

- `src/app` — App Router pages and shared layout
- `src/components` — reusable navigation, footer, cards, grids, and editorial components
- `src/data/products.js` — demo catalog and category data
- `src/data/customization.js`, `src/data/gift.js` — jewelry and gift packaging options and demo pricing
- `src/lib/format.js` — price formatting
- `src/lib/customization.js`, `src/lib/gift.js` — customization state, gift state, validation, and price helpers
- `public/images` — local demo imagery
- `next.config.mjs` — Next.js configuration
- `postcss.config.mjs` — Tailwind CSS/PostCSS configuration
- `jsconfig.json` — JavaScript path aliases

## Demo scope

Product names, prices, and editorial copy are realistic demo content. Jewelry and gift customization are frontend-only with live SVG previews and demo pricing; checkout, accounts, payment, and backend ordering are not implemented. Gift customization state is shared between customization routes during a session but is not persisted after a full page reload. The local images are demo assets and should be replaced with owned or appropriately licensed imagery before a public launch.

## Available checks

```bash
npm run build
```
