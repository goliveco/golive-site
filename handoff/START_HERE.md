# Golive website handoff v2 — start here

Handoff from **Claude Design** to **Claude Code** for golive.co.ke. Prepared 28 November 2026.
This replaces `design_handoff_golive_site` and `golive_website_handoff` (both out of date; do not build from them).

## The short version

The site is **already built** in Astro in this repository (branch `homepage-discovery`).
Claude Design is the **visual reference**. Continue from the code; do not start a new project.

## Five pages, two jobs

| Page | URL | Claude Design file | Job |
| --- | --- | --- | --- |
| Home | `/` | `Home.dc.html` | **Build trust.** Introduce Golive, its services and the clients it has worked with. |
| NGO landing | `/ngo` | `NGO Landing.dc.html` | **Convert ad traffic.** One action: book a free audit call in Google Calendar. |
| Education landing | `/education` | `Education Landing.dc.html` | Convert ad traffic (same pattern). |
| Financial institutions landing | `/financial-institutions` | `Financial Institutions Landing.dc.html` | Convert ad traffic (same pattern). |
| Business landing | `/business` | `Business Landing.dc.html` | Convert ad traffic (same pattern). |

Plus `/privacy` and the 404 page. Everything else is archived (see below).

**Home** has a sticky header whose links all go to sections on the homepage (Services, Work, Clients,
How it works, Pricing, FAQs) and a "Book a discovery call" button.

**Landing pages** receive all paid traffic. They have no site navigation: logo plus one booking button.
Every call to action books the free audit call. The NGO design is the reference for the full conversion
treatment; the other three designs still need the same edits (see OPEN_ITEMS.md).

## Read in this order

1. `CLAUDE.md` — rules for working on this site.
2. `OPEN_ITEMS.md` — what is missing or waiting for approval.
3. `PROMPTS.md` — step-by-step prompts for Claude Code.
4. `brand/BRAND.md` — logo, colours, type.
5. `design/` — copies of the five Claude Design pages (open them in Claude Design to see them rendered).
6. `content/` — the content the pages are built from (copies of `src/content/data`).

## Run it

```bash
npm install
npm run dev        # http://localhost:4321 (first run downloads /assets from golive.co.ke)
npm run build && npm run preview
```

Environment variables (Vercel and `.env`):

| Variable | Purpose |
| --- | --- |
| `PUBLIC_BOOKING_URL` | Google Calendar appointment schedule link. Empty: form only. `pending`: labelled placeholder for previews. |
| `PUBLIC_ALLOW_INDEX` | Set `true` only at the production cutover. Otherwise every page is `noindex`. |
| `SANITY_PROJECT_ID`, `SANITY_DATASET` | Sanity content (`onf5b7d5`, `production`). Without them the site uses the bundled JSON. |

## Where things live in the code

| What | Where |
| --- | --- |
| Homepage | `src/pages/index.astro` |
| Landing pages (one template) | `src/pages/[sector].astro` + `src/content/data/sectors.json` (headings) + `sectors-extracted.json` (generated from the Claude Design pages) |
| Booking section (calendar + fallback form) | `src/components/BookingSection.astro`, `src/components/react/DiscoveryForm.tsx` |
| Walkthrough (Visit → Enquire → Follow up → Book) | `src/components/react/Walkthrough.tsx` |
| Tech stack strip | `src/components/TechStack.astro` (simple-icons) |
| Layout, header, footer | `src/layouts/Base.astro` (`minimal` prop for landing pages) |
| Tracking | `public/analytics.js` |
| Brand tokens | `src/styles/global.css` |
| Archived pages | `src/_archive/pages` (About, Contact, Services, Work); Claude Design `project/_archive/` |
