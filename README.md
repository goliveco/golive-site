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

## Homepage (discovery-call version)

Branch `homepage-discovery`. Run locally:

```bash
npm install
npm run dev          # http://localhost:4321  (fetches /assets from golive.co.ke first time via npm run fetch-assets)
npm run build && npm run preview
```

The site sets `<meta name="robots" content="noindex, nofollow">` on every page unless the build has
`PUBLIC_ALLOW_INDEX=true`. Set that only on the production cutover.

### Google Calendar booking

Discovery calls are booked through a Google Calendar **appointment schedule** (booking page).

1. In Google Calendar: Create → Appointment schedule. Name it "Website discovery call", 30 minutes,
   set availability, buffers and the booking form questions, and turn on Google Meet if wanted.
2. Open the schedule → Share → copy the booking page link (https://calendar.app.google/… or
   https://calendar.google.com/calendar/appointments/schedules/…).
3. Set `PUBLIC_BOOKING_URL` to that link in Vercel (and `.env` locally) and rebuild.

With the link set, `#book` shows the booking calendar (embedded, plus an "Open the booking page" link)
and the request form moves into a "No suitable time?" fallback. Without it, only the request form shows.
`PUBLIC_BOOKING_URL=pending` shows a labelled placeholder for previews.

### Meta Pixel

Pixel/dataset `300526877225469` ("Golive", business portfolio Golive Interactive) is set in `site.json` (`metaPixel`).
It loads only after the visitor allows **Marketing** cookies (revoked again if they withdraw), sends `PageView`, and sends
`Schedule` with `eventID` = `lead_ref` when `planning_call_booked` fires.

### Google Ads conversion

Set `PUBLIC_GADS_CONVERSION=AW-<conversion id>/<label>` in Vercel (Production) and redeploy. The site then loads the
Ads tag next to GA4 and sends a `conversion` (with `transaction_id` = `lead_ref`) when `planning_call_booked` fires.
Consent mode applies: without marketing consent Google gets a cookieless ping only. Bookings made directly on the
Google Calendar page cannot be seen by the site, so they are not counted.

Bookings land in the Golive calendar; Google sends the confirmation and reminder emails. The site cannot see
which slot was booked, so record confirmed bookings in the CRM.

### Lead capture: how no lead is lost (Dec 2026)

Every form (booking card on the landing pages, chat bubble, /contact) posts to the Google Apps Script lead
endpoint (`scripts/lead-endpoint.gs`, URL in `src/lib.ts`) through `window.golive.sendLead` in `public/analytics.js`.

- **On the page:** each send has a submission id (`_sid`). A failed send is retried twice (10 s timeout each). If it
  still fails, the lead is kept in an on-device outbox (localStorage, up to 7 days), resent on the visitor's next page
  view and by `sendBeacon` when they leave, and the form shows email / WhatsApp / Google Calendar fallbacks.
- **At the endpoint:** saving to the Sheet and emailing the team are independent; either one is enough for a success.
  Repeats of the same `_sid` are ignored (6 h). A filled spam trap goes to a "Spam check" tab, never deleted.
  Every row keeps `utm_*`, `gclid`/`gbraid`/`wbraid`, landing page, `lead_ref` and an "Ad click" flag.
- **Follow-up:** `dailyLeadCheck` (8 AM Nairobi) emails the directors any lead without a Status.
  `syncCalendarBookings` (hourly) copies direct Google Calendar bookings into the Sheet.
  Confirmation emails to visitors are off until `SEND_CONFIRMATION=yes` is set (needs director approval).
- **Ad source:** utm/gclid are kept for the visit; with Marketing consent they are also kept 30 days so a later
  enquiry still links to the ad. Optional second Google Ads conversion for chat/contact:
  `PUBLIC_GADS_ENQUIRY_CONVERSION=AW-<id>/<label>`.
- **After changing the .gs file:** paste it into the Apps Script project (info@golive.co.ke), Deploy > Manage
  deployments > Edit > New version (same URL), run `setup()` once, then `testLead()`.

### Booking path and events

1. Every "Book a website discovery call" / "Book a discovery call" link goes to `#book` on the homepage.
2. `#book` holds `DiscoveryForm` (React). It validates in the browser (required name, organisation,
   work email, organisation type; accessible inline errors, focus moves to the first error), then posts
   to FormSubmit (`info@golive.co.ke`, cc the directors). **This is a call request, not a calendar booking**:
   the confirmation says the team will reply with times within one working day.
3. Hidden fields sent with each request: `lead_ref` (first-party reference, e.g. `GL-…`), `utm_source`,
   `utm_medium`, `utm_campaign`, `landing_page`, `referrer`. No personal data goes to analytics.

`public/analytics.js` pushes these to `window.dataLayer` (for GA4/GTM once consent allows):

| Event | When | Recorded by the site? |
| --- | --- | --- |
| `cta_click` `{cta}` | Any element with `data-cta` is clicked | Yes |
| `form_start` `{form, lead_ref}` | First focus in the discovery form | Yes |
| `enquiry_submitted` `{form, lead_ref, utm_*}` | FormSubmit accepted the request (2xx); once per `lead_ref` | Yes |
| `planning_call_booked` `{form, lead_ref, page}` | The booking card sent a planning call request (fires with `enquiry_submitted`, form `planning_call`). Mark as a **key event** in GA4. Also sends the Google Ads conversion when `PUBLIC_GADS_CONVERSION` is set | Yes |
| Booking confirmed | Call time agreed | **No** — happens by email/calendar; record in CRM against `lead_ref` |
| Qualified | Team marks the lead as qualified | **No** — CRM; qualification definition still to agree |

Business measure: qualified discovery calls booked per 100 eligible homepage sessions. Report the
underlying counts (sessions, enquiries, confirmed bookings, qualified bookings, attended calls) separately.

### Pages (November 2026)

The site has five pages: `/` (home), `/ngo`, `/education`, `/financial-institutions` and `/business`, plus
`/privacy` and the 404 page. The sector pages are one template (`src/pages/[sector].astro`) fed by
`src/content/data/sectors.json` (headings) and `sectors-extracted.json` (generated from the Claude Design landing pages).
The old About, Contact, Services and Work pages are archived in `src/_archive/pages` (not built); move them back
into `src/pages` to restore them.

### Required fields, auto-reply and follow-up (Dec 2026, endpoint version 3)
- Every field on the booking card, chat and contact form is required and checked (`src/validate.ts`; the same rules run in `scripts/lead-endpoint.gs`). Website can be "No website yet".
- A submission that fails the server check goes to the "Needs check" tab, still alerts the team ("[Incomplete]"), and gets no auto-reply.
- Every accepted lead gets a branded auto-reply (SEND_CONFIRMATION=yes), Status "New", an Owner (LEAD_OWNER) and "Reply due" (REPLY_SLA_HOURS working hours, default 1; working hours Mon-Sat 7 AM-7 PM EAT).
- `followUpCheck` (hourly) reminds the owner at "Reply due" and escalates to both directors 3 working hours later. Setting Status stamps "First reply at"; "Contacted" sets "Next follow-up" two working days on. `dailyLeadCheck` (8 AM) sends one digest.
