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
- An AI-first growth agency: AI does the work, people make the calls. Each service has AI built in: AI visibility checks (Be found), an AI front desk on the website and WhatsApp (Be answered), and AI lead scoring and follow-up (Be booked).
- Golive charges partly for results: the final Connect payment follows the first enquiries; Care includes a fee credit if a monthly check is missed; results-based fees tied to qualified meetings held are available on Sales Pipeline. Results are agreed in writing. AI handles repeatable work and a named Golive expert signs off every step.

## Three results, three services

- [Be found](${SITE}/be-found) (Golive Care): show up on Google and AI assistants such as ChatGPT and Gemini, with the website kept fast, secure and checked every month.
- [Be answered](${SITE}/be-answered) (Golive Connect): a website, forms and follow-up that send every enquiry to a named person and a CRM in the client's name.
- [Be booked](${SITE}/be-booked) (Golive Sales Pipeline): campaigns and follow-up that book qualified meetings into the client's calendar; results-based fees available.

## Who Golive works with

- [Education websites](${SITE}/education): schools, colleges and universities that need admissions enquiries and open-day bookings.
- [Healthcare websites](${SITE}/healthcare): hospitals and clinics that need appointment requests and patient enquiries.
- [Financial institution websites](${SITE}/financial-institutions): banks, SACCOs and insurers that need account, loan and policy enquiries.
- [NGO websites](${SITE}/ngo): NGOs and charities that need donations, partners and volunteers.
- [Business websites](${SITE}/business): companies that need quote requests, demos and sales meetings.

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
