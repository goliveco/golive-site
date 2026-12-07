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

## Done 28 November 2026
- Code pushed to GitHub (`main`, `homepage-discovery`); Vercel project linked; previews on every push.
- Google Calendar booking page "Website planning call" (info@golive.co.ke, 30 min, Meet, Mon–Fri 9–5 EAT, 24 h notice); `PUBLIC_BOOKING_URL` set.
- Offer changed from free audit to free website planning call on all pages.
- Footer, floating WhatsApp / back-to-top / cookie buttons, cookie banner and Privacy settings panel matching the previous site; GA4 loads only after consent.
- "Illustrative example" labels removed (Golive confirmed content is real); photos confirmed purchased.
- Domain: registrar and DNS are HostAfrica (ns1/ns2.host-ww.net), not Cloudflare.

## Done 7 December 2026 (approved 2027–2030 decisions)
- USP on the homepage and every landing page: "One partner for the whole journey. Owned by you."
- One call to action everywhere: "Book a planning call". One offer ladder on the homepage: Plan → Build → Grow.
- Sector order: Education, Financial institutions, NGOs, Business (nav, homepage, footer).
- Landing pages rebuilt as one story: problem → solution (journey) → how we build it → proof → outcomes → how to start → FAQ → book.
- No prices or budget ranges anywhere; cost FAQ replaced with "What results can we expect?".

- Homepage aligned (problem → solution → proof → services → Plan/Build/Grow → who we help); eBee is the lead case.
- Services aligned: website first, "owned by you" in each, Plan/Build/Grow step tags. Services, cases and logos come from Sanity (onf5b7d5/production) when it is reachable: edit them there, then rebuild.

- Benchmark (Solid Digital model) applied to the homepage: hero stats strip, offices on the page, "Results, not just websites", and a "People lead. AI speeds up the work" section.

- Approved 7 Dec: three reasons on the homepage (One partner · Owned by you · Proven to action); Grow named "Golive Growth Programme" with a monthly "Golive Action Score"; care plan under Grow; tender/RFP route with a one-working-day reply promise.

## Still open after 7 December
- Average client tenure and total projects since 2012: confirm, then add to the hero stats strip.
- Stats strip: add the total project count and client/country count once the directors confirm them.
- Clutch profile and 10 reviews; show the rating in the stats strip once there are 10.
- Named testimonials (see the testimonial brief), full case-study pages after client approval.
- A name for the Plan / Build / Grow method; monthly insights articles; list any awards.
- /healthcare added (proof: AAR Hospital, Lions SightFirst rebuild). Hero uses the AAR case image; swap in a purchased healthcare photo when available.
- Google Calendar booking page description still mentions "a budget range"; change to "a recommended scope and a clear plan".
- Cloudflare Pages + DNS cutover (needs Cloudflare and HostAfrica sign-in); set PUBLIC_ALLOW_INDEX at cutover.
- Images still load from the old site at build time; move them into the repo before cutover.

## Later
- Instant booking: connect BookingPicker to the info@ calendar (free/busy + create event with Meet) via a Google service account.
- Move homepage copy into Sanity and add the publish → rebuild webhook (Vercel deploy hook).
- HubSpot CRM connection for forms and bookings.
- Self-host General Sans.
