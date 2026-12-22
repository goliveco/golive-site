// /llms.txt: a plain-text summary of Golive for AI assistants and answer engines (llmstxt.org format).

import { stories } from '../content/data/stories';

const SITE = 'https://golive.co.ke';

const posts = Object.entries(import.meta.glob<{ frontmatter: { title: string; description: string; date: string } }>('../blog/*.md', { eager: true }))
  .map(([p, m]) => ({ slug: p.split('/').pop()!.replace(/\.md$/, ''), ...m.frontmatter }))
  .sort((a, b) => String(b.date).localeCompare(String(a.date)));

// Customer stories, from the same data as /customers and /work/[slug] (client-approved, Sep 2025 to Sep 2026).
const results = stories.map((st) => {
  const m = st.metric ? `${st.metric.label}: ${st.metric.pre ?? ''}${st.metric.n}${st.metric.suf ?? ''}. ` : '';
  return `[${st.client}](${SITE}/work/${st.slug}): ${m}${st.headline}`;
});

export const GET = () => {
  const body = `# Golive Interactive

> Golive Interactive Limited is a Nairobi agency, founded in 2012, that builds and manages websites connected to how organisations win customers: being found in search, taking better enquiries, responding to them, helping customers decide and following up. The domain, website, content and customer data belong to the client.

- Offices in Nairobi, Kenya: Indigo, Spring Valley, General Mathenge, Westlands; and Nairobi Garage, Waterpark Business Park, Karen. Also Cowork Tahoe, South Lake Tahoe, United States, and Lancaster University, Lancaster, United Kingdom. Clients in Kenya, East Africa, the UK and the US.
- Founded by Lincoln Kamwaro Wangai (Director, Creative & Technology) and Patricia Wanjira Warui (Director, Marketing, PR & Strategy).
- Email: info@golive.co.ke
- Phone and WhatsApp: +254 720 975 909
- First step: answer the six questions in "See if you fit" at ${SITE}/#review. A director reviews the answers and arranges a free website review. Planning calls can also be booked at ${SITE}/contact
- Scope and fees are agreed in writing after the review. Golive does not publish prices.

## Six services, taken separately or as one connected system

- [Your website](${SITE}/#website): strategy, design, development and copy, with service and location pages, WhatsApp and conversion tracking.
- [Local search](${SITE}/#search): Google Business Profile, local keyword research, service and location pages, structured data and content ready for AI search.
- [Smart enquiry forms](${SITE}/#enquiry-form): multi-step forms that adapt to the answers and route each enquiry to the right person.
- [Lead response](${SITE}/#response): acknowledgements by WhatsApp, email and SMS, alerts for the team, CRM records and handover to a person.
- [Interactive tools](${SITE}/#tools): calculators, estimators, selectors and booking tools.
- [Automatic follow-ups](${SITE}/#follow-up): reminders for enquiries, quotations, appointments and incomplete applications, which stop when the customer acts or opts out.

Golive can work with an existing website. Managed clients receive monthly checks, improvements, a performance report and a 30-minute review meeting.

## Client results

Every number is approved by the client and measured from September 2025 to September 2026:

${results.map((r) => `- ${r}`).join('\n')}

Golive also runs products of its own: WINK (digital business cards that capture leads, with M-Pesa) and EventApp (event registration and check-in).

## Articles

${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}`).join('\n')}

## Key pages

- [Home](${SITE}/)
- [Customer stories](${SITE}/customers)
- [Our Story](${SITE}/about)
- [Contact](${SITE}/contact)
- [Blog](${SITE}/blog)

## Languages

The site is in English (${SITE}/). The team also works in Kiswahili.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
