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

## Routes

- `/` — campaign homepage with categories, featured pieces, gift editing, brand story, and atelier CTA
- `/collection` — full jewelry collection
- `/collection/necklaces`, `/collection/rings`, `/collection/earrings`, `/collection/bracelets` — category pages
- `/product/[slug]` — demo product detail pages
- `/journal/choosing-gold-jewelry-as-a-gift` — SEO editorial gift guide
- `/customize` — atelier landing page with links to both designers
- `/customize/bracelet` — interactive bracelet designer with live SVG preview
- `/customize/name-necklace` — interactive name necklace designer with live SVG preview

## Project structure

- `src/app` — App Router pages and shared layout
- `src/components` — reusable navigation, footer, cards, grids, and editorial components
- `src/data/products.js` — demo catalog and category data
- `src/lib/format.js` — price formatting
- `public/images` — local demo imagery
- `next.config.mjs` — Next.js configuration
- `postcss.config.mjs` — Tailwind CSS/PostCSS configuration
- `jsconfig.json` — JavaScript path aliases

## Demo scope

Product names, prices, and editorial copy are realistic demo content. Customization is frontend-only with live SVG previews and demo pricing; checkout, accounts, and backend ordering are not implemented. The local images are demo assets and should be replaced with owned or appropriately licensed imagery before a public launch.

## Available checks

```bash
npm run build
```
