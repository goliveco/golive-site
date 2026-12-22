# New site preview (/lab): items not yet approved for the public site

Draft tags and the preview banner were hidden on 22 Dec 2026 at the director's request. These items are still
unapproved. None may go on golive.co.ke without a director decision.

| Item | Where | What is needed |
|---|---|---|
| Hero headline "More customers in 90 days." | `hero` in `src/content/data/lab-site.ts` | Written terms of the 90-day commitment |
| "If you qualify and enquiries aren't up after 90 days, we waive our monthly fee until they are." | `hero.commitment` (rendered in previews only) | Qualifying criteria, baseline, measure, what is waived; both directors' sign-off; legal review |
| "Live in 5 business days, once your checklist is in" | `hero.note` (rendered in previews only) | Confirmation it is deliverable; what the checklist contains |
| Terms placeholder | `commitmentTerms` (rendered in previews only) | Replace with the real terms |
| Seven commitments under "Our guarantees" | `guarantees` | Director approval; legal review |
| FAQ answers: monthly fee, CRM, WhatsApp and SMS, M-PESA, stopping work, multiple branches | `faqs` with `status: 'draft'` | Director confirmation of each answer |
| "See if you fit" form | `ReviewForm.astro` | A real enquiry or booking connection; until then it must say nothing was sent |
| Privacy policy | `src/pages/lab/privacy-policy.astro` | Contact, providers, retention; legal review |
