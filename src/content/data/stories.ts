/** Customer stories (rebuild v3, 18 Dec 2026). Numbers are client-approved and cover Sep 2025 – Sep 2026.
 *  Each story is a page: src/pages/work/[slug].astro.
 *  Copy rule: no audience or sector named; speak to the problem solved. */
export type Story = {
  slug: string; client: string; url: string; img: string; tags: string[];
  metric?: { n: number; pre?: string; suf?: string; label: string };
  headline: string; summary: string; before: { h: string; p: string }; after: string;
  built: { t: string; d?: string }[]; tone: string;
  /** For stories without a number: second line of the hero and the large text on the After card. */
  tagline?: string; afterBig?: string;
  seo?: { title: string; description: string };
};
export const PERIOD = 'Sep 2025 – Sep 2026';
export const stories: Story[] = [
  { slug: 'afex-hub', client: 'AFEX Hub', url: 'https://www.afexhub.co.ke/', img: '/images/v3/afex.webp', tags: ['Website', 'Lead follow-up'],
    metric: { n: 73, pre: '+', suf: '%', label: 'Leads' }, headline: '115 leads, up 73%, from a platform where every enquiry reaches a person.',
    summary: 'Audience research, a platform with web and WhatsApp enquiry routes, a lead tracker and monthly reporting turned interest into consultations.',
    before: { h: 'Interest, but no system.', p: 'Families were interested, but the services were hard to follow and the route to a consultation was not clear.' },
    after: '115 leads from September 2025 to September 2026.',
    built: [ { t: 'Audience research' }, { t: 'Website with web and WhatsApp enquiry routes' }, { t: 'Lead tracker and follow-up' }, { t: 'Monthly reporting' } ], tone: '#1B0B4D',
    seo: { title: 'AFEX Hub case study: 115 leads, up 73% | Golive', description: 'How Golive built the AFEX Hub website and lead follow-up: audience research, web and WhatsApp enquiry routes, lead tracker and monthly reporting.' } },
  { slug: 'ankole-grill', client: 'Ankole Grill', url: 'https://www.ankole.co.ke/', img: '/images/v3/ankole.webp', tags: ['Website'],
    metric: { n: 74, pre: '+', suf: '%', label: 'Bookings' }, headline: 'Bookings up 74% from a site that feels like the place itself.',
    summary: 'A site that shows the atmosphere and food before a guest arrives, and moves them to a reserved table in a few steps.',
    before: { h: 'A great place, a hard path to a table.', p: 'Guests needed a feel for the restaurant and an easy route to menus, locations and reservations.' },
    after: 'More bookings from September 2025 to September 2026.',
    built: [ { t: 'The digital experience', d: 'A site that presents the atmosphere and food before a guest ever arrives.' }, { t: 'A short path to a table', d: 'From exploring to choosing a location and reserving, in a few steps.' } ], tone: '#2A1A0E' },
  { slug: 'lanterns-for-light', client: 'Lanterns for Light', url: 'https://lanternsforlight.org/', img: '/images/v3/lanterns.webp', tags: ['Website', 'Lead follow-up'],
    metric: { n: 54, pre: '+', suf: '%', label: 'Donations' }, headline: 'Donations up 54% once giving became the next step on every page.',
    summary: 'A clear story of the work, Donate as the main action, and a pipeline that thanks every supporter and invites them back.',
    before: { h: 'Supporters cared, but giving was not the next step.', p: 'People needed to see where help goes, and gifts needed to be tracked and followed up.' },
    after: 'More donations from September 2025 to September 2026.',
    built: [ { t: 'A clear story', d: 'The mission and programmes set out so supporters see where help goes.' }, { t: 'Giving as the next step', d: 'Donate is the main action across the site, with a short route to give.' }, { t: 'A donations pipeline', d: 'Every gift and enquiry is captured, acknowledged and followed up.' } ], tone: '#1A1A14' },
  { slug: 'ebee', client: 'eBee', url: 'https://ebee.africa/ke/', img: '/images/v3/ebee.webp', tags: ['Website'],
    metric: { n: 23, pre: '+', suf: '%', label: 'Shop leads' }, headline: 'Shop leads up 23% with a clear route from product to test ride.',
    summary: 'Separate journeys so each customer finds the right bicycle, with a test ride or the shop one step from every product.',
    before: { h: 'Interest in the product, no clear next step.', p: 'Customers needed to see which electric bicycle fits them, then book a test ride or buy.' },
    after: 'More shop leads from September 2025 to September 2026.',
    built: [ { t: 'Clear product journeys', d: 'Separate paths for personal and business customers, so each finds the bicycles that fit.' }, { t: 'Paths to act', d: 'A test ride or the online shop is a direct next step from every product.' } ], tone: '#0B1A1F' },
  { slug: 'dynamic-people', client: 'Dynamic People Consulting', url: 'https://dpckenya.com/', img: '/images/v3/dynamic.webp', tags: ['Website'],
    metric: { n: 23, pre: '+', suf: '%', label: 'Lead submissions' }, headline: 'Lead submissions up 23% once a broad offer became easy to scan.',
    summary: 'Three clear service pillars and separate paths for clients and job seekers, so prospects go straight to a consultation.',
    before: { h: 'A broad offer, mixed in with job seekers.', p: 'Prospective clients had to work out the offer, and the careers journey got in the way.' },
    after: 'More lead submissions from September 2025 to September 2026.',
    built: [ { t: 'Three clear pillars', d: 'Services organised into three pillars a busy leader can scan quickly.' }, { t: 'Separate journeys', d: 'Clients and job seekers each get their own path, so prospects reach a consultation.' } ], tone: '#2B1305',
    seo: { title: 'Dynamic People: lead submissions up 23% | Golive', description: 'How Golive rebuilt the Dynamic People Consulting website: three clear service pillars and separate journeys, with lead submissions up 23%.' } },
  { slug: 'crestview', client: 'Crestview Early Years', url: 'https://crestviewdaycare.co.ke/', img: '/images/v3/crest.webp', tags: ['Website'],
    metric: { n: 17, pre: '+', suf: '%', label: 'Location traffic and bookings' }, headline: 'Visits and bookings up 17% with a warm, simple path to enrol.',
    summary: 'A site that builds trust before the first visit, with booking a visit and enrolling one tap away.',
    before: { h: 'Trust comes before the first visit.', p: 'Families wanted to see the space, the programmes and the people, then book a visit without calling around.' },
    after: 'More location traffic and bookings from September 2025 to September 2026.',
    built: [ { t: 'Programmes at a glance', d: 'Each stage set out with what a child does there.' }, { t: 'A four-step enrolment path', d: 'Book a visit, induction, paperwork, welcome day.' }, { t: 'Enrol and talk to us, everywhere', d: 'The two next steps sit in the header of every page.' } ], tone: '#0E1F3D',
    seo: { title: 'Crestview case study: visits and bookings up 17% | Golive', description: 'How Golive built the Crestview Early Years website: programmes at a glance and a four-step enrolment path, with visits and bookings up 17%.' } },
  { slug: 'latvia-kenya', client: 'Latvia in Kenya', url: 'https://latviakenya.com/', img: '/images/v3/latvia.webp', tags: ['Website'],
    headline: 'One clear door to the right office, in three languages.',
    summary: 'A site for the Honorary Consul of Latvia in Kenya that sends every visitor to the right route: visit, study, business or help.',
    before: { h: 'Many questions, many different offices.', p: 'Visitors arrive with very different needs, and many belong to other authorities. They need the right route fast.' },
    after: 'English, Latvian and Russian versions, with clear routes for each kind of enquiry.',
    built: [ { t: 'Four clear routes', d: 'Visit Latvia, study and skills, business cooperation, and help for Latvians in Kenya.' }, { t: 'The right authority', d: 'Office and notices pages explain what the consulate handles and where else to go.' }, { t: 'Three languages', d: 'English, Latvian and Russian versions of the site.' }, { t: 'Urgent help', d: 'A direct route for urgent assistance on every page.' } ], tone: '#14213D', tagline: 'Three languages.', afterBig: 'EN · LV · RU' },
  { slug: 'green-for-life', client: 'Green for Life', url: 'https://greenforlife.africa/', img: '/images/v3/green.webp', tags: ['Website'],
    headline: 'A book launch with a shop, e-book and audiobook, and an order one tap away.',
    summary: 'A home for Dr Isaac Kalua Green\u2019s book Green for Life: the story, the author, every format and a direct way to order.',
    before: { h: 'A big book needs more than a launch.', p: 'Readers needed the story behind the book, every way to buy it, and a quick way to order or ask a question.' },
    after: 'Print, e-book and audiobook in one place, with WhatsApp ordering and chat on every page.',
    built: [ { t: 'The book and the author', d: 'The story, the Green Philosophy and the author\u2019s journey, told on one clear page.' }, { t: 'Every way to buy', d: 'An online shop, an e-book, an audiobook and a list of book stores.' }, { t: 'Order on WhatsApp', d: 'Get your copy opens a WhatsApp order, and a chat button sits on every page.' } ], tone: '#0B1F12', tagline: 'Every format.', afterBig: 'Shop · E-book · Audio' },
  { slug: 'kitui-green-run', client: 'Kitui Green Run', url: 'https://kituigreenrun.com/', img: '/images/v3/kitui.webp', tags: ['Website'],
    headline: 'Run for Rain: one site for runners, results, sponsors and the cause.',
    summary: 'An event site that counts down to race day, sets out every category, keeps the results and gallery, and brings in sponsors.',
    before: { h: 'One race, many audiences.', p: 'Runners, corporate teams, sponsors and supporters of the cause each needed their own answer and next step.' },
    after: 'Race information, results, gallery and sponsorship enquiries in one place, ready for race day on 30 May 2027.',
    built: [ { t: 'Race information', d: 'Race categories, a countdown to race day, a runner\u2019s guide and FAQs.' }, { t: 'Results and gallery', d: 'Last year\u2019s results and photos, kept for runners to find.' }, { t: 'The cause', d: 'RainBank explains how the race supports rainwater harvesting in Kitui.' }, { t: 'Sponsors and teams', d: 'Clear routes for sponsorship and corporate team enquiries.' } ], tone: '#0D2A1A', tagline: 'Run for Rain.', afterBig: 'Race · Results · Partners' },
];
export const bySlug = (s: string) => stories.find((x) => x.slug === s);
