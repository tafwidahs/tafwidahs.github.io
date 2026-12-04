# Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS. Every page is statically generated.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where to edit text

| What | File |
| --- | --- |
| Each case study (one file each) | `src/content/case-studies/<slug>.ts` |
| Bookshelf list (titles, blurbs, tags, spine colours) | `src/content/books.ts` |
| Home page copy | `src/app/page.tsx` |
| About, Skills, Contact, Side projects panels | `src/components/panels/*Content.tsx`, `src/components/Cartridges.tsx` |
| Email, LinkedIn, Stock Watcher links | `src/lib/site.ts` |

In case study files, wrap words in `**double asterisks**` to make them bold.

## Images

- `public/pixel/` holds the lossless pixel art (room, cat sprites, portrait). It is served as the original PNG.
- `public/cases/` holds screenshots as WebP (max 1600 px wide). GitHub Pages has no image server, so convert new screenshots to WebP before adding them.

## Deploy (GitHub Pages)

The site is a static export (`npm run build` writes it to `out/`). Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to https://tafwidahs.github.io.

One-time setup: in the repo on GitHub, go to Settings > Pages and set Source to "GitHub Actions".

To preview the export locally: `npm run build` then `npx serve out`.

## Environment

`NEXT_PUBLIC_SITE_URL` sets the public URL used for the sitemap, robots.txt and social previews. It defaults to `https://tafwidahs.github.io`. Change it in the workflow if you add a custom domain.
