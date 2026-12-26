# GOLDORA

A luxury jewelry and custom jewelry design project.

## Frontend setup

This repository currently contains only the Next.js frontend foundation. No website pages or UI have been added yet.

### Requirements

- Node.js 20.9 or newer
- npm 10 or newer

### Run locally

```bash
npm install
npm run dev
```

Next.js will start on `http://localhost:3000`. The root page is intentionally not implemented yet.

### Available checks

```bash
npm run build
```

## Project structure

- `src/app/layout.js` — root application layout
- `src/app/globals.css` — Tailwind CSS entry point
- `next.config.mjs` — Next.js configuration
- `postcss.config.mjs` — Tailwind CSS/PostCSS configuration
- `jsconfig.json` — JavaScript path aliases
