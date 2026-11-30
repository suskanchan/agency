# Liren Astro Theme

An Astro implementation of the six approved Liren HTML prototypes, based on the supplied WebArchive source and the approved local HTML prototypes.

## Included page templates

- `/` — Home
- `/work/` — Projects index, including category filtering
- `/work/northwind/` — Northwind case study
- `/blog/` — Blog index, including category filtering
- `/blog/why-astro-for-agency-sites/` — Full supplied article
- `/blog/<slug>/` — Article template for the other four supplied blog cards
- `/about/` — About and team

The other four blog cards include the source-provided title, date, category, image, and excerpt. Their full article copy was not present in the supplied archive; add that copy before publishing those pages as finished articles.

## Requirements

- Node.js 22
- npm

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

Astro generates static pages in `dist/`.

## Cloudflare Pages

Use these settings:

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: 22

Set the production domain in `astro.config.mjs` before launch. The current `site` value is a placeholder.

## Content and design source

The approved page fragments are stored under `src/data/liren/pages/`; the shared header and footer fragments are in `src/data/liren/`. Local prototype images and font files are under `public/assets/_astro/`. Page-specific CSS is in `public/liren/css/`.

The source archive was not supplied with complete copy for all blog articles, so those article bodies are intentionally not invented. Footer destinations for the style guide, privacy policy, and terms were outside the six supplied templates and remain as original routes; add those pages or update their links before publishing.
