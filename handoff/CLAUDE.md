# Rules for Claude Code on golive-site

## Scope
- Five pages only: `/`, `/ngo`, `/education`, `/financial-institutions`, `/business` (+ `/privacy`, 404).
  Do not restore archived pages unless asked.
- Home builds trust. Landing pages convert: one action (book the free audit call), no site navigation,
  no links that send visitors off the page except Privacy and WhatsApp.
- Continue from the existing Astro code. Use Claude Design as the visual reference.

## Stack (keep it)
Astro 7 (static), React islands only for interactive parts, Tailwind 4 (`@utility`, tokens in `global.css`),
Sanity for editable content, GitHub → Vercel previews, Cloudflare for DNS/live. Pin new dependencies to exact
versions published at least two weeks ago.

## Content
- British English. Short, plain sentences. No invented figures, clients, quotes or testimonials.
- Results only from `content/cases.json` (`metricN`/`metricL`); keep the timeframe with the number.
- Golive confirmed (28 Nov 2026) that all content on the site is real; do not add "Illustrative example" labels.
- All photography is purchased and licensed by Golive Interactive.
- Prices: Audit/review KES 350,000–500,000; Build KES 1.5–4 million; Retainer KES 100,000–250,000 a month.
  Awaiting final approval (OPEN_ITEMS.md). No timelines are promised.
- Client logos only from `content/clients.json`; permission still to confirm.

## Brand
- Logo: `public/brand/golive-logo.svg` (light backgrounds) and `golive-logo-white.svg` (dark). Do not redraw or recolour.
- Brand purple `#6f2ae8` (from Logo.pdf). Font: General Sans.
- A new theme is coming from Claude Design. Apply it through the tokens in `src/styles/global.css`, not per page.

## Booking and tracking
- Primary action: the free 30-minute **website planning call**. Booking card `BookingPicker` (Mon–Fri 9:00–17:00 EAT,
  24 h notice) sends a request via FormSubmit to info@golive.co.ke, cc the directors; Google Calendar booking page
  (`PUBLIC_BOOKING_URL`, "Website planning call") is linked as an alternative. Never send personal data to analytics.
- Events (`public/analytics.js`): `cta_click`, `form_start`, `enquiry_submitted`, plus `booking_open` on the
  Claude Design pages. Keep `lead_ref` and UTM fields on every form.
- Calendar bookings and qualification are recorded outside the site (Google Calendar / CRM).

## Quality bar before any handover
- `npm run build` passes. No horizontal scroll at 320, 390, 820 and 1440 px.
- Keyboard: walkthrough tabs (arrows, Home, End), FAQ disclosures, form errors announced and focused.
- Pages stay `noindex` until the production cutover.
- Commit on a branch, never directly on `main`; do not bypass commit signing.
