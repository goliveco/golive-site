// /llms.txt: a plain-text summary of Golive for AI assistants and answer engines (llmstxt.org format).

const SITE = 'https://golive.co.ke';

const posts = Object.entries(import.meta.glob<{ frontmatter: { title: string; description: string; date: string } }>('../blog/*.md', { eager: true }))
  .map(([p, m]) => ({ slug: p.split('/').pop()!.replace(/\.md$/, ''), ...m.frontmatter }))
  .sort((a, b) => String(b.date).localeCompare(String(a.date)));

// Results as shown on the live site (approved by each client, September 2025 to September 2026).
const results = [
  'AFEX Hub: 115 leads, up 73% (Platforms and Sales Pipeline). Case study: https://golive.co.ke/work/afex-hub',
  'Ankole Grill: bookings up 74%',
  'Lanterns for Light: donations up 54%',
  'eBee shop: leads up 23%',
  'Dynamic: lead submissions up 23%',
  'Crestview Daycare: bookings up 17%',
];

export const GET = () => {
  const body = `# Golive Interactive

> Golive Interactive Limited is a Nairobi growth agency, founded in 2012, that has built over 600 websites. Golive builds the digital platform, follows up every enquiry and books the meeting, then keeps it all working. It is an AI-first agency: AI does the repeatable work and people make the calls. Everything is set up in the client's own name and owned by the client.

- Offices in Nairobi, Kenya: Indigo, Spring Valley, General Mathenge, Westlands; and Nairobi Garage, Waterpark Business Park, Karen. Also Cowork Tahoe, South Lake Tahoe, United States, and Lancaster University, Lancaster, United Kingdom. Clients in Kenya, East Africa, the UK and the US.
- Founded by Lincoln Kamwaro Wangai (Director, Creative & Technology) and Patricia Wanjira Warui (Director, Marketing, PR & Strategy).
- Email: info@golive.co.ke
- Phone and WhatsApp: +254 720 975 909
- First step: a free planning call with a director, covering the website, enquiries and follow-up. Book at ${SITE}/contact
- Scope and fees are agreed in writing after the planning call. Golive does not publish prices.

## Three products, sold and built in this order

- [Platforms](${SITE}/platforms): websites, web apps and portals built so every visitor can enquire, apply or book. Includes audience research, design and build, an AI front desk on web chat and WhatsApp, forms and CRM, tracking of each enquiry to its source, and handover of code, content and accounts.
- [Sales Pipeline](${SITE}/sales-pipeline): every enquiry followed up until it becomes a meeting. Includes an AI front desk, CRM with lead scoring, human qualifying (people make the calls), follow-up sequences, booking into the calendar and a monthly results ledger of meetings held.
- [Care](${SITE}/care): website maintenance and growth care. Golive monitors uptime, speed, security and Google and AI search visibility, applies updates and fixes, makes small content changes and sends a plain-words report every month. Care also works with websites Golive did not build.

## Which product fits

- "Our website looks fine but brings in no enquiries": start with Platforms.
- "Enquiries come in, then go quiet": start with Sales Pipeline.
- "We can't tell which marketing brings clients": Sales Pipeline, results ledger.
- "Our site is slow, out of date or hard to change": Care, or a new platform.

## Client results

Every number is approved by the client and measured from September 2025 to September 2026:

${results.map((r) => `- ${r}`).join('\n')}

Golive also runs products of its own: WINK (digital business cards that capture leads, with M-Pesa) and EventApp (event registration and check-in).

## Articles

${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}`).join('\n')}

## Key pages

- [Home](${SITE}/)
- [Our Story](${SITE}/about)
- [Contact](${SITE}/contact)
- [Blog](${SITE}/blog)

## Languages

The homepage is available in English (${SITE}/), Kiswahili (${SITE}/sw/), French (${SITE}/fr/), Spanish (${SITE}/es/), German (${SITE}/de/) and Polish (${SITE}/pl/).
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
