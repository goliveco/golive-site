# Prompts for Claude Code (run in order)

**1 · Orient**
> Read handoff/START_HERE.md, handoff/CLAUDE.md and handoff/OPEN_ITEMS.md. Run `npm install` and `npm run build`. Summarise the five pages, what each is for, and anything in the code that contradicts the handoff. Do not change files yet.

**2 · Publish the code**
> Add the remote https://github.com/goliveco/golive-site.git and push `main` and `homepage-discovery`. Then list what I need to do in Vercel to link the repo and set PUBLIC_BOOKING_URL and PUBLIC_ALLOW_INDEX.

**3 · Booking**
> Here is our Google Calendar booking link: <link>. Set it as PUBLIC_BOOKING_URL, check the booking section on all five pages at 390 px and 1440 px, and confirm the fallback form still works and tracks enquiry_submitted.

**4 · Match the landing pages to Claude Design**
> Compare src/pages/[sector].astro with handoff/design/NGO Landing.dc.html. Bring the website's NGO page closer to the design (hero mock, audit card, case studies, how it works, booking panel) without adding exit links. Then apply the same to Education, Financial institutions and Business. Keep one template.

**5 · Apply the theme**
> Here is the new theme from Claude Design: <link or tokens>. Apply it through src/styles/global.css tokens so all five pages change together. Show me before/after screenshots at 390 px and 1440 px.

**6 · Consent and analytics**
> Add a cookie consent banner (essential / analytics / marketing) and load GA4 G-9SDJQ1WHFQ only after consent. Push cta_click, form_start, enquiry_submitted and booking_open to dataLayer. No personal data in events.

**7 · Launch checks**
> Run the build and check 320/390/820/1440 px for overflow, keyboard access, alt text, contrast and noindex. List anything blocking launch from handoff/OPEN_ITEMS.md.
