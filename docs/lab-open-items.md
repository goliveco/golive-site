# New site preview (/lab): items not yet approved for the public site

Draft tags and the preview banner were hidden on 22 Dec 2026 at the director's request. These items are still
unapproved. None may go on golive.co.ke without a director decision.

| Item | Where | What is needed |
|---|---|---|
| Hero 90-day commitment line | `hero` in `src/content/data/lab-site.ts` | Written terms of the 90-day commitment |
| "Our 90-day commitment: if you qualify and your enquiries have not grown by then, we pause our monthly fee until they do." | `hero.commitment` (rendered in previews only) | Qualifying criteria, baseline, measure, what is waived; both directors' sign-off; legal review |
| "Launch in 5 working days, after we receive your content" | `hero.note` (rendered in previews only) | Confirmation it is deliverable; what the checklist contains |
| Terms placeholder | `commitmentTerms` (rendered in previews only) | Replace with the real terms |
| Seven commitments under "Our guarantees" | `guarantees` | Director approval; legal review |
| FAQ answers: monthly fee, CRM, WhatsApp and SMS, M-PESA, stopping work, multiple branches | `faqs` with `status: 'draft'` | Director confirmation of each answer |
| "See if you fit" form | `ReviewForm.astro` | A real enquiry or booking connection; until then it must say nothing was sent |
| Privacy policy | `src/pages/lab/privacy-policy.astro` | Contact, providers, retention; legal review |

## 22 Dec 2026, design round (07:30 EAT)

- The six service sections and "What's included" are now one showcase (`#build`). Each service keeps its own link (`#website`, `#search`, and so on); a link opens that service in the showcase.
- The list of unwritten 90-day terms no longer shows on the page. It is still tracked here: qualifying criteria, the starting point, how growth is measured, both directors' agreement and legal review are all still needed before the commitment line or the "Launch in 5 working days" note can go public.
- The hero link beside the commitment now reads "See our commitments" and goes to Our guarantees. Restore a "See terms" link once written terms exist.
- The website demonstration shows a sample rating for the fictional clinic, marked "Sample", in place of a placeholder quotation.
- Waiting on the directors: real client screenshots and photographs (AFEX Hub, Ankole Grill, eBee) for the page.

## /lab/home (chosen by the director, 22 Dec 2026)

- Built from the approved draft with Golive's own section layouts. `/lab/` stays as the earlier preview.
- The form sends nothing until a backend is connected. The 90-day fee pause, the 5-day launch note and the commitments show in previews only, until the terms are approved and reviewed.
- Charts: client columns are drawn from the approved percentages in `stories.ts` with the year before set to 100. Report, outcome and calculator charts use labelled example figures. The 90-day and 5-day number cards follow the same preview-only rule as the commitments.
