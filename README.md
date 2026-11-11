# golive-site

golive.co.ke, built on Golive's **Custom** stack. This is the pilot for that model.

| Layer | Tool | Where it lives |
|---|---|---|
| Pages | **Astro 7** (static output) | `src/pages`, `src/layouts` |
| Styling | **Tailwind 4** | `src/styles/global.css` (brand tokens in `@theme`) |
| Interactive parts | **React 19** islands | `src/components/react` (work filter, lead-leak calculator, enquiry form) |
| Content | **Sanity** | schemas in `studio/`, queries in `src/content.ts` |
| Previews | Vercel | every push / branch |
| Live | Cloudflare | DNS, CDN, SSL; hosting at launch |

## Content
`src/content.ts` reads from Sanity when `SANITY_PROJECT_ID` (and optionally `SANITY_DATASET`, default `production`) is set.
If Sanity is not configured or a type is empty, it falls back to the JSON in `src/content/data`, so the site always builds.
Each page's `<meta name="content-source">` shows which source it was built from.

### First-time Sanity setup
1. Create a Sanity project (dataset `production`).
2. `node scripts/sanity-seed.mjs` → `cd studio && SANITY_STUDIO_PROJECT_ID=<id> npx sanity dataset import seed.ndjson production --replace`
3. Set `SANITY_PROJECT_ID` in Vercel (and Cloudflare at launch).
4. Deploy the Studio: `cd studio && SANITY_STUDIO_PROJECT_ID=<id> npx sanity deploy` (golive.sanity.studio).
5. Add a Sanity webhook on publish → Vercel deploy hook, so edits go live in about a minute.

## Images
`scripts/fetch-assets.mjs` copies images from the current golive.co.ke into `public/assets` at build time.
Images uploaded in Sanity take priority over these files.

## Commands
`npm run dev` · `npm run build` · `npm run preview`
