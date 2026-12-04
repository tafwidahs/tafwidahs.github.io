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
- `public/cases/` holds screenshots. `next/image` serves them as AVIF/WebP at the right size.

## Environment

Set `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`) in Vercel once you have a custom domain. It is used for the sitemap, robots.txt and social previews. Without it, the Vercel production URL is used.
