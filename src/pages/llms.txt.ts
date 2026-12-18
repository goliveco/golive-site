// /llms.txt: a plain-text summary of Golive for AI assistants and answer engines (llmstxt.org format).
import { home } from '../i18n/home';

const SITE = 'https://golive.co.ke';
const t = home.en;

const clients: Record<string, string> = {
  'ankole-grill': 'Ankole Grill',
  'ol-pejeta': 'Ol Pejeta Conservancy',
  ebee: 'eBee Africa',
  'mahindra-kenya': 'Mahindra Kenya',
  'afex-hub': 'AFEX Hub',
  'dynamic-people': 'Dynamic People',
  'lanterns-for-light': 'Lanterns for Light Foundation',
  abe: 'A Better Education',
  oppenhaus: 'Oppenhaus',
  crestview: 'Crestview Early Years Daycare',
};

const posts = Object.entries(import.meta.glob<{ frontmatter: { title: string; description: string; date: string } }>('../blog/*.md', { eager: true }))
  .map(([p, m]) => ({ slug: p.split('/').pop()!.replace(/\.md$/, ''), ...m.frontmatter }))
  .sort((a, b) => String(b.date).localeCompare(String(a.date)));

const packageNames = ['Connect', 'Sales Pipeline', 'Care'];

export const GET = () => {
  const results = Object.entries(t.cases)
    .map(([slug, c]) => `- ${clients[slug] ?? slug} (${c.sector}): ${c.pill}`)
    .join('\n');
  const packages = t.packages.list
    .map((p, i) => `### ${packageNames[i] ?? p.label}\n${p.for}\nIncludes: ${p.items.join('; ')}.`)
    .join('\n\n');
  const faqs = t.faq.items.map((f) => `### ${f.q}\n${f.a}`).join('\n\n');

  const body = `# Golive Interactive

> Golive Interactive Limited is a Nairobi growth studio, founded in 2012, that has designed and built over 600 websites in more than 12 years. It helps schools, hospitals and clinics, banks, SACCOs and insurers, and NGOs get found on Google and AI assistants, answer every enquiry and book more meetings. It builds and runs websites connected to a CRM set up in the client's own name, so enquiries turn into bookings, donations and meetings. One partner for the whole journey. Owned by you.

- Offices in Nairobi, Kenya: Indigo, Spring Valley, General Mathenge, Westlands; and Nairobi Garage, Waterpark Business Park, Karen. The team works remotely and serves clients in Kenya, East Africa, the US, the UK and India.
- Founded by Lincoln Kamwaro Wangai (Director, Creative & Technology) and Patricia Wanjira Warui (Director, Marketing, PR & Strategy).
- Email: info@golive.co.ke
- Phone and WhatsApp: +254 720 975 909
- First step: a free 30-minute enquiry and AI visibility check (a planning call). Book at ${SITE}/#book
- Scope and fees are agreed in writing after the free check. Golive does not publish prices.
- Golive charges partly for results: the final Connect payment follows the first enquiries; Care includes a fee credit if a monthly check is missed; results-based fees tied to qualified meetings held are available on Sales Pipeline. Results are agreed in writing. AI handles repeatable work and a named Golive expert signs off every step.

## Three products, sold in this order

- [Platforms](${SITE}/platforms): websites, web apps and portals built so every visitor can enquire, apply or book, with an AI front desk, forms, CRM and tracking, owned by the client.
- [Sales Pipeline](${SITE}/sales-pipeline): an AI front desk, CRM with scoring, human qualifying, follow-up and booking, and a monthly results ledger of meetings held.
- [Care](${SITE}/care): maintenance and growth care. Golive monitors the platform, acts on what it finds and reports it in plain words every month.
- [Case study: AFEX Hub](${SITE}/work/afex-hub)

## Services

${packages}

## Client results

Results reported by Golive clients after their websites went live:

${results}

## Frequently asked questions

${faqs}

## Articles

${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}`).join('\n')}

## Key pages

- [Home](${SITE}/)
- [About Golive](${SITE}/about)
- [Contact](${SITE}/contact)
- [Blog](${SITE}/blog)

## Languages

The homepage is available in English (${SITE}/), Kiswahili (${SITE}/sw/), French (${SITE}/fr/), Spanish (${SITE}/es/), German (${SITE}/de/) and Polish (${SITE}/pl/).
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
