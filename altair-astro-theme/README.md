# Altair Astro Theme

A static Astro implementation of the supplied Altair theme captures. The homepage preserves the archived markup and CSS; the blog index and article pages use the captured visual system. A tag and category archive template is included.

## Requirements
- Node.js 22 (the existing project uses Node 22)
- npm

## Local preview
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```
Astro outputs the deployable site to `dist/`.

## Cloudflare Pages
1. Push this folder to a GitHub repository.
2. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and branch.
4. Build settings: **Framework preset: Astro**, **Build command: `npm run build`**, **Build output directory: `dist`**.
5. Set Node version to 22 in the build environment if configurable.
6. Save and deploy. Cloudflare Pages will rebuild on each push.

If deploying into an existing Astro project, merge `src/`, `public/`, `astro.config.mjs`, and the dependency from `package.json`; do not replace your existing config without checking it first.

## Content
Edit `src/data/posts.json` to add/update posts. `content` is HTML for article body. Tags and categories automatically feed the archive routes: `/blog/tag/<tag-slug>/` and `/blog/category/<category-slug>/`.

## Notes
- The font provided by you is installed as `public/fonts/bro.woff2` and preloaded.
- The home page and article/blog capture source fragments are in `src/data/` for reference.
- The two article bodies not included in the supplied single-post archive are starter/demo copy based on the supplied blog listing and homepage article screenshot; replace with your final copy.
- External theme-purchase and Cloudflare demo beacon scripts were removed.
- Update `site` in `astro.config.mjs` to your production domain before launch.
