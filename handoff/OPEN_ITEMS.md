# Open items (as of 28 November 2026)

## Blocking launch
| Item | Owner | Notes |
| --- | --- | --- |
| Google Calendar booking link | Golive | Create an appointment schedule ("Website discovery call" / "Free audit call", 30 min, Google Meet, minimum notice about one week). Set `PUBLIC_BOOKING_URL`, and paste it into the NGO page Tweaks › Booking in Claude Design. |
| Push code to GitHub | Golive / Claude Code | Repo `goliveco/golive-site` exists but is empty. Push `main` and `homepage-discovery`. |
| Link Vercel to GitHub | Golive | Vercel project `golive-site` (team scope `info-50355663s-projects`). Add env vars above. |
| GA4 and cookie consent | Claude Code | GA4 ID `G-9SDJQ1WHFQ`. Load only after consent; old consent banner is in the archived Claude Design Home. |
| Cloudflare DNS for golive.co.ke | Golive | Point to Vercel at cutover; set `PUBLIC_ALLOW_INDEX=true`; keep existing URLs/redirects (see archived `seo/` notes). |

## Approvals
- Prices in FAQs and "Two ways to work".
- Client logo permissions; AAR Hospital page copy quoted in Selected work.
- Mahindra "413 qualified vehicle enquiries in one quarter" and other case figures.
- Photography: Nairobi illustration in the hero; stock-style photos (driver, desk, workshop) need licence checks.
- Positioning line "A global digital growth agency based in Nairobi, Kenya." and the "30-minute call with Lincoln or Patricia".
- Privacy page lists offices in four countries; confirm before launch.

## Design work still to do
- Apply the NGO conversion treatment to the Education, Financial Institutions and Business designs
  (CTA wording, long-form sections behind the Long-form tweak, Google Calendar booking panel, no exit links).
  The Education design still shows the expired "Book by 15 November" banner.
- Financial Institutions page has no finance case study (uses Mahindra and Dynamic People).
- Website landing pages are simpler than the Claude Design versions (no interactive dashboard or comparison);
  match them after the theme is set.
- New theme / design system from Claude Design, applied to all five pages.

## Later
- Move homepage copy into Sanity and add the publish → rebuild webhook (Vercel deploy hook).
- HubSpot CRM connection for forms and bookings.
- Self-host General Sans.
