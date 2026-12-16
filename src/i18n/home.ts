/**
 * Homepage words in English, Swahili, French and Spanish.
 * English is the source. Swahili, French, Spanish, German and Polish were translated for Golive and should be
 * read by a fluent speaker before the January 2027 campaign. Figures are the same real results in every language.
 */
export const LANGS = ['en', 'sw', 'fr', 'es', 'de', 'pl'] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES: Record<Lang, string> = { en: 'English', sw: 'Kiswahili', fr: 'Français', es: 'Español', de: 'Deutsch', pl: 'Polski' };
export const LANG_CODE: Record<Lang, string> = { en: 'EN', sw: 'SW', fr: 'FR', es: 'ES', de: 'DE', pl: 'PL' };
export const homePath = (l: Lang) => (l === 'en' ? '/' : `/${l}/`);

type Pair = [string, string];
type Case = { sector: string; metric?: string; pill?: string };

export interface HomeDict {
  meta: { title: string; description: string };
  cta: string;
  nav: { work: string; services: string; packages: string; process: string; faqs: string; sectors: string; main: string; home: string; language: string; theme: string; dark: string; light: string };
  sectorLinks: string[]; // education, healthcare, financial-institutions, ngo, business
  pill: { studio: string; short: string; since: string; serving: string; spots: (n: number, month: string) => string; month: string };
  h1: [string, string];
  lead: string;
  note: [string, string];
  seeWork: string;
  trusted: string;
  statement: string;
  cases: Record<string, Case>;
  work: { title: string; all: string; alt: (client: string) => string };
  services: { title: string; sub: string; list: { t: string; d: string; tag: string }[] };
  tools: { title: string; sub: string; d: Record<string, string> };
  process: { title: string; sub: string; steps: { t: string; d: string; w: string }[] };
  team: { title: string; lead: string; bullets: string[]; alt: string };
  resultsLabel: string;
  packages: { title: string; sub: string; list: { label: string; for: string; items: string[] }[]; tenderT: string; tenderD: string; tenderBtn: string };
  /** How Golive charges (results-based). Optional: only English has it for now. */
  charge?: { title: string; sub: string; steps: { t: string; d: string }[]; note: string };
  included: { title: string; items: Pair[] };
  faq: { title: string; sub: string; items: { q: string; a: string }[] };
  talk: { note: string; word: string; sub: string };
  booking: { title: string; intro: string; covers: string[] };
}

const en: HomeDict = {
  meta: {
    title: 'Golive Interactive | Websites that turn interest into action',
    description: 'Golive designs and builds websites for schools, hospitals, financial institutions and NGOs that turn interest into enquiries, bookings and meetings. Since 2012.',
  },
  cta: 'Book a planning call',
  nav: { work: 'Work', services: 'Services', packages: 'Packages', process: 'Process', faqs: 'FAQs', sectors: 'Sectors', main: 'Main', home: 'Golive Interactive home', language: 'Language', theme: 'Switch light or dark mode', dark: 'Dark mode', light: 'Light mode' },
  sectorLinks: ['Schools and universities', 'Hospitals and clinics', 'Financial institutions', 'NGOs and foundations', 'Businesses'],
  pill: { studio: 'Web studio ', short: 'Web studio ', since: 'since 2012', serving: ' · Serving Africa, US, UK and South America', spots: (n, m) => `${n} spots open in ${m}`, month: 'January 2027' },
  h1: ['We build websites that turn interest into', 'action'],
  lead: 'For schools, hospitals, financial institutions and NGOs. Every enquiry reaches a named person, every result is counted, and everything is owned by you.',
  note: ['free 30 minute call,', 'no pitch'],
  seeWork: 'See our work',
  trusted: 'Trusted by institutions since 2012',
  statement: '2,030 vendor registrations. 457 donations. 103 booked consultations.\nThat\'s what our websites are built for. One partner from first visit to booked meeting. Owned by you.',
  cases: {
    'ankole-grill': { sector: "Hospitality", metric: "increase in reservations", pill: "Reservations up 31%" },
    'ol-pejeta': { sector: "Conservation", metric: "increase in shop visits", pill: "Shop visits up 39%" },
    'ebee': { sector: "E-mobility", metric: "shop visits", pill: "617 shop visits" },
    'mahindra-kenya': { sector: "Automotive", metric: "increase in website visits", pill: "Website visits up 32%" },
    'afex-hub': { sector: "Education", metric: "booked consultations", pill: "103 booked consultations" },
    'dynamic-people': { sector: "HR consulting", metric: "consultation requests in one quarter", pill: "192 consultation requests" },
    'lanterns-for-light': { sector: "NGO", metric: "increase in online donations", pill: "Online donations up 23%" },
    'abe': { sector: "Education", metric: "donation submissions", pill: "388 donation submissions" },
    'oppenhaus': { sector: "Real estate", metric: "vendor registrations", pill: "2,030 vendor registrations" },
    'crestview': { sector: "Early childhood education", metric: "leads closed", pill: "176 leads closed" },
  },
  work: { title: 'Recent work', all: 'All projects', alt: (c) => `${c} website` },
  services: {
    title: 'What we do', sub: 'Six services, one team. Each one belongs to a package, so you always know what you are getting.',
    list: [
      { t: 'Website design and build', d: 'Fast, accessible websites planned around the questions your audience asks before they act.', tag: 'Connect' },
      { t: 'Enquiry follow-up and CRM', d: 'Forms and bookings that reach a named person, with reminders, so no enquiry goes cold.', tag: 'Connect' },
      { t: 'Campaigns and digital marketing', d: 'Search, social and email that send people to pages ready to turn them into meetings.', tag: 'Sales Pipeline' },
      { t: 'Events and live experiences', d: 'Launches, open days and symposiums with sign-ups captured and followed up.', tag: 'Sales Pipeline' },
      { t: 'Strategy and branding', d: 'Positioning, messaging and identity built around the action you need people to take.', tag: 'Plan' },
      { t: 'Website care', d: 'Updates, security, backups and monthly checks, so your site keeps bringing in enquiries.', tag: 'Care' },
    ],
  },
  tools: {
    title: 'The tools we build with', sub: 'Every account is set up in your name, so nothing is locked to us.',
    d: { 'Astro': 'Fast websites', 'Next.js': 'Web apps', 'React': 'Interactive features', 'WordPress': 'Easy editing', 'Webflow': 'Visual builds', 'Framer': 'Quick launches', 'Drupal': 'Large, complex sites', 'Shopify': 'Online stores', 'Sanity': 'Content you edit', 'HubSpot': 'CRM in your name', 'Mailchimp': 'Email follow-up', 'WhatsApp': 'Quick replies', 'Google Calendar': 'Booked meetings', 'Zapier': 'Connected tools', 'Figma': 'Design and prototypes', 'GitHub': 'Code in your name', 'Google Analytics': 'Traffic and actions', 'Search Console': 'Google rankings', 'Google Ads': 'Search campaigns', 'Meta Ads': 'Social campaigns', 'Cloudflare': 'Hosting and security', 'Vercel': 'Previews and hosting', 'Netlify': 'Demo sites', 'Supabase': 'Databases' },
  },
  process: {
    title: 'Six weeks, plan to launch', sub: 'The same four steps on every project, with a review with you at the end of each.',
    steps: [
      { t: 'Plan', d: 'A free 30-minute planning call, then a short workshop on your audience, your offer and the action you need. You get a page plan and a clear scope.', w: 'Week 1' },
      { t: 'Design', d: 'Page structure first, then full designs for phone and desktop. You comment on the designs and we refine them with you.', w: 'Weeks 2 to 3' },
      { t: 'Build', d: 'We build every page, connect your forms, bookings and CRM, and test on phones, tablets and browsers.', w: 'Weeks 3 to 5' },
      { t: 'Launch and grow', d: 'We connect your domain, set up reporting and train your team. Then Care keeps it working and Sales Pipeline fills your calendar.', w: 'Week 6 onwards' },
    ],
  },
  team: {
    title: 'One team for the whole journey',
    lead: 'Golive has built websites since 2012. Lincoln Kamwaro Wangai leads strategy and creative direction, and Patricia Wanjira Warui leads the client relationship. AI speeds up research and first drafts; people make every decision.',
    bullets: ['A director is on your first call', 'Senior people plan, design and build your site', 'One owner for every step, no handoffs between agencies', 'You get a direct line, not a ticket queue'],
    alt: 'The Golive team reviewing results',
  },
  resultsLabel: 'Results',
  packages: {
    title: 'Choose your package', sub: 'Every package is scoped and fixed in writing after your free planning call. No hourly bills.',
    list: [
      { label: 'The website', for: 'For schools, hospitals, financial institutions and NGOs that lose enquiries between the website and the team.',
        items: ['Strategy, content and design', 'Fast, mobile-first, accessible build', 'Forms and bookings to a named person', 'CRM set up in your name', 'Reporting dashboard', 'Training and handover', 'First live part within 14 days', 'Final payment once enquiries reach your inbox'] },
      { label: 'Most complete', for: 'For organisations with interest but too few meetings. We run the campaigns and follow-up and book meetings into your calendar.',
        items: ['Everything in Connect and Care', 'Campaigns: search, social, email, events', 'Enquiries answered and qualified', 'Meetings booked into your calendar', 'Results-based fees available', 'Monthly Golive Action Score', 'Weekly page improvements', '90 days, then month to month'] },
      { label: 'Keep it working', for: 'For any website you already have, or every Connect site after launch.',
        items: ['Software and security updates', 'Daily backups and uptime checks', 'Small content changes each month', 'Form and booking checks', 'Monthly health report', 'Quarterly review call', 'A fee credit if we miss a monthly check'] },
    ],
    tenderT: 'Have a tender or RFP?', tenderD: 'Send it with your booking request. We reply within one working day.', tenderBtn: 'Send a tender',
  },
  charge: {
    title: 'You pay for results you can see',
    sub: 'AI handles the repeatable work and a named Golive expert checks and signs off every step. Part of what you pay depends on results we agree with you in writing.',
    steps: [
      { t: 'We agree the result', d: 'On the planning call we agree what counts: a site that keeps working, enquiries in your inbox or meetings in your calendar.' },
      { t: 'You see it yourself', d: 'Results show up in your own calendar, inbox and reports, not only in ours.' },
      { t: 'You pay for what happens', d: 'Sales Pipeline: ask about results-based fees tied to meetings held. Connect: the final payment follows your first enquiries. Care: a fee credit if we miss a monthly check.' },
    ],
    note: 'We do not promise sales. We book the meetings and your team closes.',
  },
  included: {
    title: 'Included with every package',
    items: [
      ['A senior team, not an account manager', 'You speak to the people who plan, design and build your site.'],
      ['Owned by you', 'Domain, website, CRM, ad accounts and data are set up in your name.'],
      ['Phone-first pages', 'Every page is designed and tested for the phones your audience uses.'],
      ['Speed and search basics', 'Fast pages, clean structure and Google set up from launch day.'],
      ['Training and handover', 'Your team learns to edit pages and follow up enquiries.'],
      ['A reply within one working day', 'Enquiries and tenders get an answer from us within a working day.'],
    ],
  },
  faq: {
    title: 'FAQs', sub: 'Still unsure? Ask us on a free planning call.',
    items: [
      { q: 'Who do you work with?', a: 'Schools and universities, hospitals and clinics, banks, SACCOs and insurers, NGOs and growing businesses across East Africa and beyond.' },
      { q: 'How long does a website take?', a: 'Most Connect projects go live in five to six weeks, with a first live part within 14 days of sign-off.' },
      { q: 'How much does a website cost?', a: 'It depends on what the site needs to do. We agree the package, the scope and the outcomes on the free planning call, then send a fixed proposal in writing.' },
      { q: 'Who owns the website?', a: 'You do. Your domain, website, CRM, ad accounts and data are set up in your name from day one.' },
      { q: 'Do you charge for results?', a: 'Yes, in part. With Connect, the final payment is due once enquiries reach your inbox. With Care, you get a fee credit if we miss a monthly check. With Sales Pipeline, results-based fees tied to qualified meetings held are available; ask on your planning call. We agree what counts as a result in writing before we start. We do not promise sales: your team takes the meeting and closes.' },
      { q: 'Do you handle sales for us?', a: 'With Golive Sales Pipeline we run the campaigns and follow-up and book qualified meetings into your calendar. Your team takes the meeting and closes.' },
      { q: 'Can you respond to our tender or RFP?', a: 'Yes. Send it with your booking request and we reply within one working day.' },
    ],
  },
  talk: { note: 'we reply within one working day', word: "let's talk", sub: 'Tell us about your organisation on a free 30-minute planning call.' },
  booking: {
    title: 'Book your website planning call',
    intro: 'A free 30-minute call on Google Meet with Lincoln. We look at your current website before we speak. You get:',
    covers: ['Your current website and the action you need people to take', 'Where enquiries come from today and who follows them up', 'Which package fits: Connect, Sales Pipeline or Care', 'A recommended scope and what to build first'],
  },
};

const sw: HomeDict = {
  meta: {
    title: 'Golive Interactive | Tovuti zinazogeuza hamu kuwa hatua',
    description: 'Golive husanifu na kujenga tovuti za shule, hospitali, taasisi za fedha na mashirika yasiyo ya kiserikali zinazogeuza hamu kuwa maulizo, uhifadhi na mikutano. Tangu 2012.',
  },
  cta: 'Panga simu ya mipango',
  nav: { work: 'Kazi', services: 'Huduma', packages: 'Vifurushi', process: 'Mchakato', faqs: 'Maswali', sectors: 'Sekta', main: 'Kuu', home: 'Ukurasa wa nyumbani wa Golive Interactive', language: 'Lugha', theme: 'Badilisha mwanga au giza', dark: 'Hali ya giza', light: 'Hali ya mwanga' },
  sectorLinks: ['Shule na vyuo vikuu', 'Hospitali na kliniki', 'Taasisi za fedha', 'NGO na wakfu', 'Biashara'],
  pill: { studio: 'Studio ya tovuti ', short: 'Studio ya tovuti ', since: 'tangu 2012', serving: ' · Tunahudumia Afrika, Marekani, Uingereza na Amerika Kusini', spots: (n, m) => `Nafasi ${n} wazi ${m}`, month: 'Januari 2027' },
  h1: ['Tunajenga tovuti zinazogeuza hamu kuwa', 'hatua'],
  lead: 'Kwa shule, hospitali, taasisi za fedha na NGO. Kila ulizo linamfikia mtu anayejulikana, kila matokeo yanahesabiwa, na kila kitu ni mali yako.',
  note: ['simu ya bure ya dakika 30,', 'bila kushawishiwa'],
  seeWork: 'Tazama kazi yetu',
  trusted: 'Tunaaminiwa na taasisi tangu 2012',
  statement: 'Usajili 2,030 wa wauzaji. Michango 457. Ushauri 103 uliohifadhiwa.\nHivyo ndivyo tovuti zetu zinavyojengwa kufanya. Mshirika mmoja kutoka ziara ya kwanza hadi mkutano uliohifadhiwa. Mali yako.',
  cases: {
    'ankole-grill': { sector: "Ukarimu", metric: "ongezeko la uhifadhi", pill: "Uhifadhi juu kwa 31%" },
    'ol-pejeta': { sector: "Uhifadhi wa mazingira", metric: "ongezeko la ziara za duka", pill: "Ziara za duka juu kwa 39%" },
    'ebee': { sector: "Usafiri wa umeme", metric: "ziara za duka", pill: "Ziara 617 za duka" },
    'mahindra-kenya': { sector: "Magari", metric: "ongezeko la wageni wa tovuti", pill: "Wageni wa tovuti juu kwa 32%" },
    'afex-hub': { sector: "Elimu", metric: "ushauri uliohifadhiwa", pill: "Ushauri 103 uliohifadhiwa" },
    'dynamic-people': { sector: "Ushauri wa rasilimali watu", metric: "maombi ya ushauri katika robo moja", pill: "Maombi 192 ya ushauri" },
    'lanterns-for-light': { sector: "NGO", metric: "ongezeko la michango mtandaoni", pill: "Michango mtandaoni juu kwa 23%" },
    'abe': { sector: "Elimu", metric: "michango iliyowasilishwa", pill: "Michango 388 iliyowasilishwa" },
    'oppenhaus': { sector: "Mali isiyohamishika", metric: "usajili wa wauzaji", pill: "Usajili 2,030 wa wauzaji" },
    'crestview': { sector: "Elimu ya awali", metric: "wateja waliopatikana", pill: "Wateja 176 waliopatikana" },
  },
  work: { title: 'Kazi za hivi karibuni', all: 'Miradi yote', alt: (c) => `Tovuti ya ${c}` },
  services: {
    title: 'Tunachofanya', sub: 'Huduma sita, timu moja. Kila huduma iko ndani ya kifurushi, kwa hivyo unajua unachopata.',
    list: [
      { t: 'Usanifu na ujenzi wa tovuti', d: 'Tovuti za haraka zinazofikika, zilizopangwa kulingana na maswali ambayo hadhira yako huuliza kabla ya kuchukua hatua.', tag: 'Connect' },
      { t: 'Ufuatiliaji wa maulizo na CRM', d: 'Fomu na uhifadhi vinavyomfikia mtu anayejulikana, pamoja na vikumbusho, ili hakuna ulizo linalopoa.', tag: 'Connect' },
      { t: 'Kampeni na masoko ya kidijitali', d: 'Utafutaji, mitandao ya kijamii na barua pepe zinazowapeleka watu kwenye kurasa zilizo tayari kuwageuza kuwa mikutano.', tag: 'Sales Pipeline' },
      { t: 'Matukio na uzoefu wa moja kwa moja', d: 'Uzinduzi, siku za wazi na makongamano, usajili ukinaswa na kufuatiliwa.', tag: 'Sales Pipeline' },
      { t: 'Mkakati na chapa', d: 'Msimamo, ujumbe na utambulisho uliojengwa kuzunguka hatua unayohitaji watu wachukue.', tag: 'Plan' },
      { t: 'Utunzaji wa tovuti', d: 'Masasisho, usalama, nakala rudufu na ukaguzi wa kila mwezi, ili tovuti yako iendelee kuleta maulizo.', tag: 'Care' },
    ],
  },
  tools: {
    title: 'Zana tunazotumia', sub: 'Kila akaunti inafunguliwa kwa jina lako, kwa hivyo hakuna kinachofungiwa kwetu.',
    d: { 'Astro': 'Tovuti za haraka', 'Next.js': 'Programu za wavuti', 'React': 'Vipengele shirikishi', 'WordPress': 'Kuhariri kwa urahisi', 'Webflow': 'Ujenzi wa kuona', 'Framer': 'Uzinduzi wa haraka', 'Drupal': 'Tovuti kubwa', 'Shopify': 'Maduka ya mtandaoni', 'Sanity': 'Maudhui unayohariri', 'HubSpot': 'CRM kwa jina lako', 'Mailchimp': 'Ufuatiliaji kwa barua pepe', 'WhatsApp': 'Majibu ya haraka', 'Google Calendar': 'Mikutano iliyopangwa', 'Zapier': 'Zana zilizounganishwa', 'Figma': 'Usanifu na mifano', 'GitHub': 'Msimbo kwa jina lako', 'Google Analytics': 'Wageni na hatua', 'Search Console': 'Nafasi kwenye Google', 'Google Ads': 'Kampeni za utafutaji', 'Meta Ads': 'Kampeni za mitandao', 'Cloudflare': 'Upangishaji na usalama', 'Vercel': 'Hakiki na upangishaji', 'Netlify': 'Tovuti za majaribio', 'Supabase': 'Hifadhidata' },
  },
  process: {
    title: 'Wiki sita, kutoka mpango hadi uzinduzi', sub: 'Hatua nne zile zile kwa kila mradi, na mapitio pamoja nawe mwishoni mwa kila hatua.',
    steps: [
      { t: 'Mpango', d: 'Simu ya bure ya mipango ya dakika 30, kisha warsha fupi kuhusu hadhira yako, huduma yako na hatua unayohitaji. Unapata mpango wa kurasa na wigo ulio wazi.', w: 'Wiki 1' },
      { t: 'Usanifu', d: 'Kwanza muundo wa kurasa, kisha miundo kamili ya simu na kompyuta. Unatoa maoni na tunaiboresha pamoja nawe.', w: 'Wiki 2 hadi 3' },
      { t: 'Ujenzi', d: 'Tunajenga kila ukurasa, tunaunganisha fomu, uhifadhi na CRM yako, na kujaribu kwenye simu, tableti na vivinjari.', w: 'Wiki 3 hadi 5' },
      { t: 'Uzinduzi na ukuaji', d: 'Tunaunganisha kikoa chako, tunaweka ripoti na kuifunza timu yako. Kisha Care inaiweka ikifanya kazi na Sales Pipeline inajaza kalenda yako.', w: 'Wiki 6 na kuendelea' },
    ],
  },
  team: {
    title: 'Timu moja kwa safari yote',
    lead: 'Golive imejenga tovuti tangu 2012. Lincoln Kamwaro Wangai anaongoza mkakati na ubunifu, na Patricia Wanjira Warui anaongoza uhusiano na wateja. AI inaharakisha utafiti na rasimu za kwanza; watu ndio hufanya kila uamuzi.',
    bullets: ['Mkurugenzi yupo kwenye simu yako ya kwanza', 'Wataalamu wakuu hupanga, husanifu na kujenga tovuti yako', 'Mmiliki mmoja kwa kila hatua, bila kukabidhiana kati ya mawakala', 'Unapata mawasiliano ya moja kwa moja, si foleni ya tiketi'],
    alt: 'Timu ya Golive ikipitia matokeo',
  },
  resultsLabel: 'Matokeo',
  packages: {
    title: 'Chagua kifurushi chako', sub: 'Kila kifurushi kinapangwa na kuthibitishwa kwa maandishi baada ya simu yako ya bure ya mipango. Hakuna malipo kwa saa.',
    list: [
      { label: 'Tovuti', for: 'Kwa shule, hospitali, taasisi za fedha na NGO zinazopoteza maulizo kati ya tovuti na timu.',
        items: ['Mkakati, maudhui na usanifu', 'Ujenzi wa haraka unaoanza na simu na unaofikika', 'Fomu na uhifadhi kwa mtu anayejulikana', 'CRM kwa jina lako', 'Dashibodi ya ripoti', 'Mafunzo na makabidhiano', 'Sehemu ya kwanza hewani ndani ya siku 14'] },
      { label: 'Kamili zaidi', for: 'Kwa mashirika yenye hamu lakini mikutano michache. Tunaendesha kampeni na ufuatiliaji na kupanga mikutano kwenye kalenda yako.',
        items: ['Kila kitu katika Connect na Care', 'Kampeni: utafutaji, mitandao, barua pepe, matukio', 'Kila ulizo linajibiwa na kuhitimishwa', 'Mikutano kwenye kalenda yako', 'Golive Action Score ya kila mwezi', 'Maboresho ya kurasa kila wiki', 'Siku 90, kisha mwezi kwa mwezi'] },
      { label: 'Iendelee kufanya kazi', for: 'Kwa tovuti yoyote uliyonayo tayari, au kila tovuti ya Connect baada ya uzinduzi.',
        items: ['Masasisho ya programu na usalama', 'Nakala rudufu na ukaguzi wa kila siku', 'Mabadiliko madogo ya maudhui kila mwezi', 'Ukaguzi wa fomu na uhifadhi', 'Ripoti ya afya ya kila mwezi', 'Simu ya mapitio kila robo mwaka'] },
    ],
    tenderT: 'Una zabuni au RFP?', tenderD: 'Itume pamoja na ombi lako la kupanga simu. Tunajibu ndani ya siku moja ya kazi.', tenderBtn: 'Tuma zabuni',
  },
  included: {
    title: 'Vinavyokuja na kila kifurushi',
    items: [
      ['Timu ya wataalamu wakuu, si msimamizi wa akaunti', 'Unazungumza na watu wanaopanga, kusanifu na kujenga tovuti yako.'],
      ['Mali yako', 'Kikoa, tovuti, CRM, akaunti za matangazo na data zote ziko kwa jina lako.'],
      ['Kurasa zinazoanza na simu', 'Kila ukurasa umesanifiwa na kujaribiwa kwa simu ambazo hadhira yako hutumia.'],
      ['Kasi na misingi ya utafutaji', 'Kurasa za haraka, muundo safi na Google kuwekwa tangu siku ya uzinduzi.'],
      ['Mafunzo na makabidhiano', 'Timu yako inajifunza kuhariri kurasa na kufuatilia maulizo.'],
      ['Jibu ndani ya siku moja ya kazi', 'Maulizo na zabuni hupata jibu kutoka kwetu ndani ya siku moja ya kazi.'],
    ],
  },
  faq: {
    title: 'Maswali', sub: 'Bado una shaka? Tuulize kwenye simu ya bure ya mipango.',
    items: [
      { q: 'Mnafanya kazi na nani?', a: 'Shule na vyuo vikuu, hospitali na kliniki, benki, SACCO na kampuni za bima, NGO na biashara zinazokua kote Afrika Mashariki na kwingineko.' },
      { q: 'Tovuti inachukua muda gani?', a: 'Miradi mingi ya Connect huwa hewani ndani ya wiki tano hadi sita, na sehemu ya kwanza hewani ndani ya siku 14 baada ya kuidhinishwa.' },
      { q: 'Tovuti inagharimu kiasi gani?', a: 'Inategemea kile tovuti inahitaji kufanya. Tunakubaliana kuhusu kifurushi, wigo na matokeo kwenye simu ya bure ya mipango, kisha tunatuma pendekezo la maandishi.' },
      { q: 'Nani anamiliki tovuti?', a: 'Wewe. Kikoa chako, tovuti, CRM, akaunti za matangazo na data vinawekwa kwa jina lako tangu siku ya kwanza.' },
      { q: 'Mnashughulikia mauzo kwa ajili yetu?', a: 'Kwa Golive Sales Pipeline tunaendesha kampeni na ufuatiliaji na kupanga mikutano iliyohitimu kwenye kalenda yako. Timu yako inahudhuria mkutano na kufunga mauzo.' },
      { q: 'Mnaweza kujibu zabuni au RFP yetu?', a: 'Ndiyo. Itume pamoja na ombi lako la kupanga simu na tunajibu ndani ya siku moja ya kazi.' },
    ],
  },
  talk: { note: 'tunajibu ndani ya siku moja ya kazi', word: 'tuongee', sub: 'Tueleze kuhusu shirika lako kwenye simu ya bure ya mipango ya dakika 30.' },
  booking: {
    title: 'Panga simu yako ya mipango ya tovuti',
    intro: 'Simu ya bure ya dakika 30 kwenye Google Meet na Lincoln. Tunaangalia tovuti yako ya sasa kabla ya kuzungumza. Unapata:',
    covers: ['Tovuti yako ya sasa na hatua unayohitaji watu wachukue', 'Maulizo yanatoka wapi leo na nani anayafuatilia', 'Kifurushi kinachofaa: Connect, Sales Pipeline au Care', 'Wigo unaopendekezwa na cha kujenga kwanza'],
  },
};

const fr: HomeDict = {
  meta: {
    title: 'Golive Interactive | Des sites web qui transforment l’intérêt en action',
    description: 'Golive conçoit et développe des sites web pour les écoles, hôpitaux, institutions financières et ONG qui transforment l’intérêt en demandes, réservations et rendez-vous. Depuis 2012.',
  },
  cta: 'Réserver un appel',
  nav: { work: 'Réalisations', services: 'Services', packages: 'Formules', process: 'Méthode', faqs: 'FAQ', sectors: 'Secteurs', main: 'Principal', home: 'Accueil Golive Interactive', language: 'Langue', theme: 'Passer en mode clair ou sombre', dark: 'Mode sombre', light: 'Mode clair' },
  sectorLinks: ['Écoles et universités', 'Hôpitaux et cliniques', 'Institutions financières', 'ONG et fondations', 'Entreprises'],
  pill: { studio: 'Studio web ', short: 'Studio web ', since: 'depuis 2012', serving: ' · Clients en Afrique, aux États-Unis, au Royaume-Uni et en Amérique du Sud', spots: (n, m) => `${n} places libres en ${m}`, month: 'janvier 2027' },
  h1: ['Des sites web qui transforment l’intérêt en', 'action'],
  lead: 'Pour les écoles, hôpitaux, institutions financières et ONG. Chaque demande arrive à une personne nommée, chaque résultat est mesuré, et tout vous appartient.',
  note: ['appel gratuit de 30 minutes,', 'sans discours commercial'],
  seeWork: 'Voir nos réalisations',
  trusted: 'La confiance des institutions depuis 2012',
  statement: '2 030 inscriptions de fournisseurs. 457 dons. 103 consultations réservées.\nVoilà ce pour quoi nos sites sont faits. Un seul partenaire, de la première visite au rendez-vous réservé. Et tout vous appartient.',
  cases: {
    'ankole-grill': { sector: "Restauration", metric: "de réservations en plus", pill: "Réservations +31 %" },
    'ol-pejeta': { sector: "Conservation", metric: "de visites en boutique en plus", pill: "Visites en boutique +39 %" },
    'ebee': { sector: "Mobilité électrique", metric: "visites en boutique", pill: "617 visites en boutique" },
    'mahindra-kenya': { sector: "Automobile", metric: "de visites du site en plus", pill: "Visites du site +32 %" },
    'afex-hub': { sector: "Éducation", metric: "consultations réservées", pill: "103 consultations réservées" },
    'dynamic-people': { sector: "Conseil RH", metric: "demandes de conseil en un trimestre", pill: "192 demandes de conseil" },
    'lanterns-for-light': { sector: "ONG", metric: "de dons en ligne en plus", pill: "Dons en ligne +23 %" },
    'abe': { sector: "Éducation", metric: "dons soumis", pill: "388 dons soumis" },
    'oppenhaus': { sector: "Immobilier", metric: "inscriptions de prestataires", pill: "2 030 inscriptions de prestataires" },
    'crestview': { sector: "Petite enfance", metric: "prospects convertis", pill: "176 prospects convertis" },
  },
  work: { title: 'Réalisations récentes', all: 'Tous les projets', alt: (c) => `Site web de ${c}` },
  services: {
    title: 'Ce que nous faisons', sub: 'Six services, une seule équipe. Chacun fait partie d’une formule, vous savez toujours ce que vous obtenez.',
    list: [
      { t: 'Conception et développement de sites', d: 'Des sites rapides et accessibles, pensés autour des questions que se pose votre public avant d’agir.', tag: 'Connect' },
      { t: 'Suivi des demandes et CRM', d: 'Formulaires et réservations qui arrivent à une personne nommée, avec rappels, pour qu’aucune demande ne refroidisse.', tag: 'Connect' },
      { t: 'Campagnes et marketing digital', d: 'Recherche, réseaux sociaux et e-mail qui mènent vers des pages prêtes à transformer l’intérêt en rendez-vous.', tag: 'Sales Pipeline' },
      { t: 'Événements et expériences en direct', d: 'Lancements, journées portes ouvertes et symposiums, avec inscriptions recueillies et suivies.', tag: 'Sales Pipeline' },
      { t: 'Stratégie et image de marque', d: 'Positionnement, messages et identité construits autour de l’action que vous attendez de votre public.', tag: 'Plan' },
      { t: 'Maintenance du site', d: 'Mises à jour, sécurité, sauvegardes et contrôles mensuels, pour que votre site continue d’apporter des demandes.', tag: 'Care' },
    ],
  },
  tools: {
    title: 'Les outils que nous utilisons', sub: 'Chaque compte est ouvert à votre nom : rien ne vous lie à nous.',
    d: { 'Astro': 'Sites rapides', 'Next.js': 'Applications web', 'React': 'Fonctions interactives', 'WordPress': 'Édition facile', 'Webflow': 'Création visuelle', 'Framer': 'Lancements rapides', 'Drupal': 'Grands sites complexes', 'Shopify': 'Boutiques en ligne', 'Sanity': 'Contenu modifiable', 'HubSpot': 'CRM à votre nom', 'Mailchimp': 'Suivi par e-mail', 'WhatsApp': 'Réponses rapides', 'Google Calendar': 'Rendez-vous réservés', 'Zapier': 'Outils connectés', 'Figma': 'Design et prototypes', 'GitHub': 'Code à votre nom', 'Google Analytics': 'Trafic et actions', 'Search Console': 'Classement Google', 'Google Ads': 'Campagnes de recherche', 'Meta Ads': 'Campagnes sociales', 'Cloudflare': 'Hébergement et sécurité', 'Vercel': 'Aperçus et hébergement', 'Netlify': 'Sites de démonstration', 'Supabase': 'Bases de données' },
  },
  process: {
    title: 'Six semaines, du plan au lancement', sub: 'Les mêmes quatre étapes pour chaque projet, avec un point avec vous à la fin de chacune.',
    steps: [
      { t: 'Plan', d: 'Un appel gratuit de 30 minutes, puis un court atelier sur votre public, votre offre et l’action attendue. Vous recevez un plan des pages et un périmètre clair.', w: 'Semaine 1' },
      { t: 'Design', d: 'D’abord la structure des pages, puis les maquettes complètes pour mobile et ordinateur. Vous commentez et nous les affinons avec vous.', w: 'Semaines 2 à 3' },
      { t: 'Développement', d: 'Nous développons chaque page, connectons vos formulaires, réservations et CRM, et testons sur téléphones, tablettes et navigateurs.', w: 'Semaines 3 à 5' },
      { t: 'Lancement et croissance', d: 'Nous connectons votre domaine, mettons en place les rapports et formons votre équipe. Ensuite, Care maintient le site et Sales Pipeline remplit votre agenda.', w: 'À partir de la semaine 6' },
    ],
  },
  team: {
    title: 'Une seule équipe pour tout le parcours',
    lead: 'Golive crée des sites web depuis 2012. Lincoln Kamwaro Wangai dirige la stratégie et la création, et Patricia Wanjira Warui dirige la relation client. L’IA accélère la recherche et les premiers jets ; ce sont des personnes qui prennent chaque décision.',
    bullets: ['Un directeur participe à votre premier appel', 'Des seniors planifient, conçoivent et développent votre site', 'Un seul responsable à chaque étape, sans relais entre agences', 'Un contact direct, pas une file de tickets'],
    alt: 'L’équipe Golive en train d’analyser des résultats',
  },
  resultsLabel: 'Résultats',
  packages: {
    title: 'Choisissez votre formule', sub: 'Chaque formule est définie et fixée par écrit après votre appel gratuit. Pas de facturation à l’heure.',
    list: [
      { label: 'Le site web', for: 'Pour les écoles, hôpitaux, institutions financières et ONG qui perdent des demandes entre le site et l’équipe.',
        items: ['Stratégie, contenu et design', 'Développement rapide, mobile d’abord, accessible', 'Formulaires et réservations vers une personne nommée', 'CRM à votre nom', 'Tableau de bord de suivi', 'Formation et passation', 'Première partie en ligne sous 14 jours'] },
      { label: 'La plus complète', for: 'Pour les organisations qui suscitent de l’intérêt mais obtiennent trop peu de rendez-vous. Nous gérons les campagnes et le suivi, et réservons les rendez-vous dans votre agenda.',
        items: ['Tout ce que comprennent Connect et Care', 'Campagnes : recherche, réseaux sociaux, e-mail, événements', 'Chaque demande traitée et qualifiée', 'Rendez-vous réservés dans votre agenda', 'Golive Action Score mensuel', 'Améliorations des pages chaque semaine', '90 jours, puis au mois'] },
      { label: 'Pour que tout fonctionne', for: 'Pour tout site que vous avez déjà, ou chaque site Connect après le lancement.',
        items: ['Mises à jour logicielles et de sécurité', 'Sauvegardes et contrôles de disponibilité quotidiens', 'Petites modifications de contenu chaque mois', 'Contrôle des formulaires et réservations', 'Rapport de santé mensuel', 'Appel de suivi trimestriel'] },
    ],
    tenderT: 'Un appel d’offres ou un RFP ?', tenderD: 'Envoyez-le avec votre demande de rendez-vous. Nous répondons sous un jour ouvré.', tenderBtn: 'Envoyer un appel d’offres',
  },
  included: {
    title: 'Inclus dans chaque formule',
    items: [
      ['Une équipe senior, pas un chargé de compte', 'Vous parlez aux personnes qui planifient, conçoivent et développent votre site.'],
      ['Tout vous appartient', 'Domaine, site, CRM, comptes publicitaires et données sont à votre nom.'],
      ['Pages pensées pour le mobile', 'Chaque page est conçue et testée sur les téléphones de votre public.'],
      ['Vitesse et référencement de base', 'Pages rapides, structure propre et Google configuré dès le lancement.'],
      ['Formation et passation', 'Votre équipe apprend à modifier les pages et à suivre les demandes.'],
      ['Une réponse sous un jour ouvré', 'Demandes et appels d’offres reçoivent une réponse sous un jour ouvré.'],
    ],
  },
  faq: {
    title: 'FAQ', sub: 'Encore des questions ? Posez-les lors d’un appel gratuit.',
    items: [
      { q: 'Avec qui travaillez-vous ?', a: 'Écoles et universités, hôpitaux et cliniques, banques, SACCO et assureurs, ONG et entreprises en croissance en Afrique de l’Est et au-delà.' },
      { q: 'Combien de temps faut-il pour un site ?', a: 'La plupart des projets Connect sont en ligne en cinq à six semaines, avec une première partie en ligne sous 14 jours après validation.' },
      { q: 'Combien coûte un site web ?', a: 'Cela dépend de ce que le site doit accomplir. Nous convenons de la formule, du périmètre et des résultats lors de l’appel gratuit, puis envoyons une proposition écrite.' },
      { q: 'À qui appartient le site ?', a: 'À vous. Domaine, site, CRM, comptes publicitaires et données sont à votre nom dès le premier jour.' },
      { q: 'Gérez-vous les ventes pour nous ?', a: 'Avec Golive Sales Pipeline, nous gérons les campagnes et le suivi et réservons des rendez-vous qualifiés dans votre agenda. Votre équipe mène le rendez-vous et conclut.' },
      { q: 'Pouvez-vous répondre à notre appel d’offres ?', a: 'Oui. Envoyez-le avec votre demande de rendez-vous et nous répondons sous un jour ouvré.' },
    ],
  },
  talk: { note: 'réponse sous un jour ouvré', word: 'parlons-en', sub: 'Parlez-nous de votre organisation lors d’un appel gratuit de 30 minutes.' },
  booking: {
    title: 'Réservez votre appel de planification',
    intro: 'Un appel gratuit de 30 minutes sur Google Meet avec Lincoln (en anglais). Nous étudions votre site actuel avant l’appel. Vous repartez avec :',
    covers: ['Votre site actuel et l’action que vous attendez de votre public', 'D’où viennent vos demandes aujourd’hui et qui les suit', 'La formule adaptée : Connect, Sales Pipeline ou Care', 'Un périmètre recommandé et ce qu’il faut construire en premier'],
  },
};

const es: HomeDict = {
  meta: {
    title: 'Golive Interactive | Sitios web que convierten el interés en acción',
    description: 'Golive diseña y desarrolla sitios web para escuelas, hospitales, instituciones financieras y ONG que convierten el interés en consultas, reservas y reuniones. Desde 2012.',
  },
  cta: 'Reservar una llamada',
  nav: { work: 'Proyectos', services: 'Servicios', packages: 'Paquetes', process: 'Proceso', faqs: 'Preguntas', sectors: 'Sectores', main: 'Principal', home: 'Inicio de Golive Interactive', language: 'Idioma', theme: 'Cambiar a modo claro u oscuro', dark: 'Modo oscuro', light: 'Modo claro' },
  sectorLinks: ['Escuelas y universidades', 'Hospitales y clínicas', 'Instituciones financieras', 'ONG y fundaciones', 'Empresas'],
  pill: { studio: 'Estudio web ', short: 'Estudio web ', since: 'desde 2012', serving: ' · Clientes en África, EE. UU., Reino Unido y Sudamérica', spots: (n, m) => `${n} plazas libres en ${m}`, month: 'enero de 2027' },
  h1: ['Creamos sitios web que convierten el interés en', 'acción'],
  lead: 'Para escuelas, hospitales, instituciones financieras y ONG. Cada consulta llega a una persona concreta, cada resultado se mide y todo es tuyo.',
  note: ['llamada gratis de 30 minutos,', 'sin venta'],
  seeWork: 'Ver proyectos',
  trusted: 'La confianza de instituciones desde 2012',
  statement: '2.030 registros de proveedores. 457 donaciones. 103 consultas reservadas.\nPara eso construimos nuestros sitios. Un solo socio, desde la primera visita hasta la reunión reservada. Todo es tuyo.',
  cases: {
    'ankole-grill': { sector: "Hostelería", metric: "más reservas", pill: "Reservas +31 %" },
    'ol-pejeta': { sector: "Conservación", metric: "más visitas a la tienda", pill: "Visitas a la tienda +39 %" },
    'ebee': { sector: "Movilidad eléctrica", metric: "visitas a la tienda", pill: "617 visitas a la tienda" },
    'mahindra-kenya': { sector: "Automoción", metric: "más visitas al sitio web", pill: "Visitas al sitio +32 %" },
    'afex-hub': { sector: "Educación", metric: "consultas reservadas", pill: "103 consultas reservadas" },
    'dynamic-people': { sector: "Consultoría de RR. HH.", metric: "solicitudes de asesoría en un trimestre", pill: "192 solicitudes de asesoría" },
    'lanterns-for-light': { sector: "ONG", metric: "más donaciones en línea", pill: "Donaciones en línea +23 %" },
    'abe': { sector: "Educación", metric: "donaciones enviadas", pill: "388 donaciones enviadas" },
    'oppenhaus': { sector: "Inmobiliario", metric: "registros de proveedores", pill: "2.030 registros de proveedores" },
    'crestview': { sector: "Educación infantil", metric: "clientes captados", pill: "176 clientes captados" },
  },
  work: { title: 'Proyectos recientes', all: 'Todos los proyectos', alt: (c) => `Sitio web de ${c}` },
  services: {
    title: 'Qué hacemos', sub: 'Seis servicios, un solo equipo. Cada uno forma parte de un paquete, así siempre sabes qué recibes.',
    list: [
      { t: 'Diseño y desarrollo web', d: 'Sitios rápidos y accesibles, pensados para las preguntas que tu público se hace antes de actuar.', tag: 'Connect' },
      { t: 'Seguimiento de consultas y CRM', d: 'Formularios y reservas que llegan a una persona concreta, con recordatorios, para que ninguna consulta se enfríe.', tag: 'Connect' },
      { t: 'Campañas y marketing digital', d: 'Búsqueda, redes sociales y correo que llevan a páginas listas para convertir el interés en reuniones.', tag: 'Sales Pipeline' },
      { t: 'Eventos y experiencias en vivo', d: 'Lanzamientos, jornadas de puertas abiertas y simposios, con inscripciones registradas y seguidas.', tag: 'Sales Pipeline' },
      { t: 'Estrategia y marca', d: 'Posicionamiento, mensajes e identidad construidos en torno a la acción que necesitas de tu público.', tag: 'Plan' },
      { t: 'Mantenimiento web', d: 'Actualizaciones, seguridad, copias de seguridad y revisiones mensuales, para que tu sitio siga trayendo consultas.', tag: 'Care' },
    ],
  },
  tools: {
    title: 'Las herramientas que usamos', sub: 'Cada cuenta se abre a tu nombre: nada queda atado a nosotros.',
    d: { 'Astro': 'Sitios rápidos', 'Next.js': 'Aplicaciones web', 'React': 'Funciones interactivas', 'WordPress': 'Edición sencilla', 'Webflow': 'Creación visual', 'Framer': 'Lanzamientos rápidos', 'Drupal': 'Sitios grandes y complejos', 'Shopify': 'Tiendas en línea', 'Sanity': 'Contenido editable', 'HubSpot': 'CRM a tu nombre', 'Mailchimp': 'Seguimiento por correo', 'WhatsApp': 'Respuestas rápidas', 'Google Calendar': 'Reuniones reservadas', 'Zapier': 'Herramientas conectadas', 'Figma': 'Diseño y prototipos', 'GitHub': 'Código a tu nombre', 'Google Analytics': 'Tráfico y acciones', 'Search Console': 'Posiciones en Google', 'Google Ads': 'Campañas de búsqueda', 'Meta Ads': 'Campañas en redes', 'Cloudflare': 'Alojamiento y seguridad', 'Vercel': 'Vistas previas y alojamiento', 'Netlify': 'Sitios de demostración', 'Supabase': 'Bases de datos' },
  },
  process: {
    title: 'Seis semanas, del plan al lanzamiento', sub: 'Los mismos cuatro pasos en cada proyecto, con una revisión contigo al final de cada uno.',
    steps: [
      { t: 'Plan', d: 'Una llamada gratuita de 30 minutos y después un taller breve sobre tu público, tu oferta y la acción que necesitas. Recibes un plan de páginas y un alcance claro.', w: 'Semana 1' },
      { t: 'Diseño', d: 'Primero la estructura de las páginas, luego los diseños completos para móvil y ordenador. Comentas los diseños y los afinamos contigo.', w: 'Semanas 2 a 3' },
      { t: 'Desarrollo', d: 'Creamos cada página, conectamos tus formularios, reservas y CRM, y probamos en móviles, tabletas y navegadores.', w: 'Semanas 3 a 5' },
      { t: 'Lanzamiento y crecimiento', d: 'Conectamos tu dominio, configuramos los informes y formamos a tu equipo. Después, Care lo mantiene funcionando y Sales Pipeline llena tu agenda.', w: 'Desde la semana 6' },
    ],
  },
  team: {
    title: 'Un solo equipo para todo el camino',
    lead: 'Golive crea sitios web desde 2012. Lincoln Kamwaro Wangai dirige la estrategia y la dirección creativa, y Patricia Wanjira Warui dirige la relación con los clientes. La IA acelera la investigación y los primeros borradores; las personas toman cada decisión.',
    bullets: ['Un director está en tu primera llamada', 'Profesionales sénior planifican, diseñan y desarrollan tu sitio', 'Un responsable para cada paso, sin traspasos entre agencias', 'Tienes una línea directa, no una cola de tickets'],
    alt: 'El equipo de Golive revisando resultados',
  },
  resultsLabel: 'Resultados',
  packages: {
    title: 'Elige tu paquete', sub: 'Cada paquete se define y se fija por escrito tras tu llamada gratuita. Sin facturas por horas.',
    list: [
      { label: 'El sitio web', for: 'Para escuelas, hospitales, instituciones financieras y ONG que pierden consultas entre el sitio web y el equipo.',
        items: ['Estrategia, contenido y diseño', 'Desarrollo rápido, pensado para móvil y accesible', 'Formularios y reservas a una persona concreta', 'CRM a tu nombre', 'Panel de informes', 'Formación y entrega', 'Primera parte en línea en 14 días'] },
      { label: 'El más completo', for: 'Para organizaciones con interés pero pocas reuniones. Gestionamos las campañas y el seguimiento y reservamos reuniones en tu agenda.',
        items: ['Todo lo de Connect y Care', 'Campañas: búsqueda, redes, correo, eventos', 'Cada consulta atendida y cualificada', 'Reuniones reservadas en tu agenda', 'Golive Action Score mensual', 'Mejoras de páginas cada semana', '90 días, después mes a mes'] },
      { label: 'Que siga funcionando', for: 'Para cualquier sitio que ya tengas, o cada sitio Connect tras el lanzamiento.',
        items: ['Actualizaciones de software y seguridad', 'Copias de seguridad y monitorización diarias', 'Pequeños cambios de contenido cada mes', 'Revisión de formularios y reservas', 'Informe mensual de estado', 'Llamada de revisión trimestral'] },
    ],
    tenderT: '¿Tienes una licitación o RFP?', tenderD: 'Envíala con tu solicitud de llamada. Respondemos en un día hábil.', tenderBtn: 'Enviar una licitación',
  },
  included: {
    title: 'Incluido en todos los paquetes',
    items: [
      ['Un equipo sénior, no un gestor de cuenta', 'Hablas con las personas que planifican, diseñan y desarrollan tu sitio.'],
      ['Todo es tuyo', 'Dominio, sitio web, CRM, cuentas publicitarias y datos están a tu nombre.'],
      ['Páginas pensadas para móvil', 'Cada página se diseña y prueba en los móviles que usa tu público.'],
      ['Velocidad y posicionamiento básico', 'Páginas rápidas, estructura limpia y Google configurado desde el lanzamiento.'],
      ['Formación y entrega', 'Tu equipo aprende a editar páginas y a dar seguimiento a las consultas.'],
      ['Respuesta en un día hábil', 'Consultas y licitaciones reciben respuesta en un día hábil.'],
    ],
  },
  faq: {
    title: 'Preguntas frecuentes', sub: '¿Aún tienes dudas? Pregúntanos en una llamada gratuita.',
    items: [
      { q: '¿Con quién trabajáis?', a: 'Escuelas y universidades, hospitales y clínicas, bancos, SACCO y aseguradoras, ONG y empresas en crecimiento de África Oriental y otros lugares.' },
      { q: '¿Cuánto tarda un sitio web?', a: 'La mayoría de los proyectos Connect están en línea en cinco a seis semanas, con una primera parte en línea en 14 días desde la aprobación.' },
      { q: '¿Cuánto cuesta un sitio web?', a: 'Depende de lo que el sitio tenga que hacer. Acordamos el paquete, el alcance y los resultados en la llamada gratuita y después enviamos una propuesta por escrito.' },
      { q: '¿De quién es el sitio web?', a: 'Tuyo. Tu dominio, sitio web, CRM, cuentas publicitarias y datos están a tu nombre desde el primer día.' },
      { q: '¿Os encargáis de las ventas?', a: 'Con Golive Sales Pipeline gestionamos las campañas y el seguimiento y reservamos reuniones cualificadas en tu agenda. Tu equipo atiende la reunión y cierra.' },
      { q: '¿Podéis responder a nuestra licitación o RFP?', a: 'Sí. Envíala con tu solicitud de llamada y respondemos en un día hábil.' },
    ],
  },
  talk: { note: 'respondemos en un día hábil', word: 'hablemos', sub: 'Cuéntanos sobre tu organización en una llamada gratuita de 30 minutos.' },
  booking: {
    title: 'Reserva tu llamada de planificación',
    intro: 'Una llamada gratuita de 30 minutos por Google Meet con Lincoln (en inglés). Revisamos tu sitio actual antes de hablar. Recibes:',
    covers: ['Tu sitio actual y la acción que necesitas de tu público', 'De dónde llegan hoy las consultas y quién las sigue', 'Qué paquete encaja: Connect, Sales Pipeline o Care', 'Un alcance recomendado y qué construir primero'],
  },
};


const de: HomeDict = {
  meta: {
    title: 'Golive Interactive | Websites, die Interesse in Handlung verwandeln',
    description: 'Golive gestaltet und entwickelt Websites für Schulen, Krankenhäuser, Finanzinstitute und NGOs, die Interesse in Anfragen, Buchungen und Termine verwandeln. Seit 2012.',
  },
  cta: 'Planungsgespräch buchen',
  nav: { work: 'Projekte', services: 'Leistungen', packages: 'Pakete', process: 'Ablauf', faqs: 'FAQ', sectors: 'Branchen', main: 'Hauptmenü', home: 'Golive Interactive Startseite', language: 'Sprache', theme: 'Hell- oder Dunkelmodus wechseln', dark: 'Dunkelmodus', light: 'Hellmodus' },
  sectorLinks: ['Schulen und Universitäten', 'Krankenhäuser und Kliniken', 'Finanzinstitute', 'NGOs und Stiftungen', 'Unternehmen'],
  pill: { studio: 'Webstudio ', short: 'Webstudio ', since: 'seit 2012', serving: ' · Kunden in Afrika, den USA, Großbritannien und Südamerika', spots: (n, m) => `${n} Plätze frei im ${m}`, month: 'Januar 2027' },
  h1: ['Wir bauen Websites, die Interesse verwandeln in', 'Handlung'],
  lead: 'Für Schulen, Krankenhäuser, Finanzinstitute und NGOs. Jede Anfrage erreicht eine benannte Person, jedes Ergebnis wird gemessen, und alles gehört Ihnen.',
  note: ['kostenloses 30-Minuten-Gespräch,', 'ohne Verkaufsdruck'],
  seeWork: 'Unsere Projekte',
  trusted: 'Institutionen vertrauen uns seit 2012',
  statement: '2.030 Lieferantenregistrierungen. 457 Spenden. 103 gebuchte Beratungen.\nDafür bauen wir unsere Websites. Ein Partner vom ersten Besuch bis zum gebuchten Termin. Alles gehört Ihnen.',
  cases: {
    'ankole-grill': { sector: "Gastronomie", metric: "mehr Reservierungen", pill: "Reservierungen +31 %" },
    'ol-pejeta': { sector: "Naturschutz", metric: "mehr Shop-Besuche", pill: "Shop-Besuche +39 %" },
    'ebee': { sector: "E-Mobilität", metric: "Shop-Besuche", pill: "617 Shop-Besuche" },
    'mahindra-kenya': { sector: "Automobil", metric: "mehr Website-Besuche", pill: "Website-Besuche +32 %" },
    'afex-hub': { sector: "Bildung", metric: "gebuchte Beratungen", pill: "103 gebuchte Beratungen" },
    'dynamic-people': { sector: "Personalberatung", metric: "Beratungsanfragen in einem Quartal", pill: "192 Beratungsanfragen" },
    'lanterns-for-light': { sector: "NGO", metric: "mehr Online-Spenden", pill: "Online-Spenden +23 %" },
    'abe': { sector: "Bildung", metric: "eingereichte Spenden", pill: "388 eingereichte Spenden" },
    'oppenhaus': { sector: "Immobilien", metric: "Anbieter-Registrierungen", pill: "2.030 Anbieter-Registrierungen" },
    'crestview': { sector: "Frühkindliche Bildung", metric: "abgeschlossene Leads", pill: "176 abgeschlossene Leads" },
  },
  work: { title: 'Aktuelle Projekte', all: 'Alle Projekte', alt: (c) => `Website von ${c}` },
  services: {
    title: 'Was wir tun', sub: 'Sechs Leistungen, ein Team. Jede gehört zu einem Paket, damit Sie immer wissen, was Sie bekommen.',
    list: [
      { t: 'Webdesign und Entwicklung', d: 'Schnelle, barrierearme Websites, geplant rund um die Fragen, die Ihre Zielgruppe stellt, bevor sie handelt.', tag: 'Connect' },
      { t: 'Anfragen-Nachverfolgung und CRM', d: 'Formulare und Buchungen, die eine benannte Person erreichen, mit Erinnerungen, damit keine Anfrage kalt wird.', tag: 'Connect' },
      { t: 'Kampagnen und digitales Marketing', d: 'Suche, Social Media und E-Mail, die Menschen auf Seiten führen, die Interesse in Termine verwandeln.', tag: 'Sales Pipeline' },
      { t: 'Events und Live-Erlebnisse', d: 'Launches, Tage der offenen Tür und Symposien, mit erfassten und nachverfolgten Anmeldungen.', tag: 'Sales Pipeline' },
      { t: 'Strategie und Marke', d: 'Positionierung, Botschaften und Identität rund um die Handlung, die Ihre Zielgruppe ausführen soll.', tag: 'Plan' },
      { t: 'Website-Pflege', d: 'Updates, Sicherheit, Backups und monatliche Prüfungen, damit Ihre Website weiter Anfragen bringt.', tag: 'Care' },
    ],
  },
  tools: {
    title: 'Unsere Werkzeuge', sub: 'Jedes Konto läuft auf Ihren Namen, nichts ist an uns gebunden.',
    d: { 'Astro': 'Schnelle Websites', 'Next.js': 'Web-Apps', 'React': 'Interaktive Funktionen', 'WordPress': 'Einfache Bearbeitung', 'Webflow': 'Visuelles Bauen', 'Framer': 'Schnelle Launches', 'Drupal': 'Große, komplexe Websites', 'Shopify': 'Onlineshops', 'Sanity': 'Inhalte, die Sie bearbeiten', 'HubSpot': 'CRM auf Ihren Namen', 'Mailchimp': 'E-Mail-Nachfassen', 'WhatsApp': 'Schnelle Antworten', 'Google Calendar': 'Gebuchte Termine', 'Zapier': 'Verbundene Tools', 'Figma': 'Design und Prototypen', 'GitHub': 'Code auf Ihren Namen', 'Google Analytics': 'Besucher und Aktionen', 'Search Console': 'Google-Rankings', 'Google Ads': 'Suchkampagnen', 'Meta Ads': 'Social-Kampagnen', 'Cloudflare': 'Hosting und Sicherheit', 'Vercel': 'Vorschau und Hosting', 'Netlify': 'Demo-Seiten', 'Supabase': 'Datenbanken' },
  },
  process: {
    title: 'Sechs Wochen vom Plan zum Launch', sub: 'Dieselben vier Schritte in jedem Projekt, mit einer gemeinsamen Abnahme am Ende jedes Schritts.',
    steps: [
      { t: 'Plan', d: 'Ein kostenloses 30-minütiges Planungsgespräch, dann ein kurzer Workshop zu Zielgruppe, Angebot und gewünschter Handlung. Sie erhalten einen Seitenplan und einen klaren Umfang.', w: 'Woche 1' },
      { t: 'Design', d: 'Zuerst die Seitenstruktur, dann vollständige Designs für Smartphone und Desktop. Sie geben Feedback, und wir verfeinern gemeinsam.', w: 'Wochen 2 bis 3' },
      { t: 'Entwicklung', d: 'Wir bauen jede Seite, verbinden Formulare, Buchungen und CRM und testen auf Smartphones, Tablets und Browsern.', w: 'Wochen 3 bis 5' },
      { t: 'Launch und Wachstum', d: 'Wir verbinden Ihre Domain, richten Berichte ein und schulen Ihr Team. Danach hält Care alles am Laufen und Sales Pipeline füllt Ihren Kalender.', w: 'Ab Woche 6' },
    ],
  },
  team: {
    title: 'Ein Team für den ganzen Weg',
    lead: 'Golive baut seit 2012 Websites. Lincoln Kamwaro Wangai leitet Strategie und Kreation, Patricia Wanjira Warui leitet die Kundenbeziehung. KI beschleunigt Recherche und erste Entwürfe; Menschen treffen jede Entscheidung.',
    bullets: ['Ein Geschäftsführer ist bei Ihrem ersten Gespräch dabei', 'Erfahrene Fachleute planen, gestalten und bauen Ihre Website', 'Eine verantwortliche Person für jeden Schritt, keine Übergaben zwischen Agenturen', 'Sie haben einen direkten Draht, keine Ticket-Warteschlange'],
    alt: 'Das Golive-Team bespricht Ergebnisse',
  },
  resultsLabel: 'Ergebnisse',
  packages: {
    title: 'Wählen Sie Ihr Paket', sub: 'Jedes Paket wird nach Ihrem kostenlosen Planungsgespräch schriftlich festgelegt. Keine Stundenabrechnung.',
    list: [
      { label: 'Die Website', for: 'Für Schulen, Krankenhäuser, Finanzinstitute und NGOs, die Anfragen zwischen Website und Team verlieren.',
        items: ['Strategie, Inhalte und Design', 'Schnell, mobil zuerst, barrierearm', 'Formulare und Buchungen an eine benannte Person', 'CRM auf Ihren Namen', 'Berichts-Dashboard', 'Schulung und Übergabe', 'Erster Teil live innerhalb von 14 Tagen'] },
      { label: 'Am umfassendsten', for: 'Für Organisationen mit Interesse, aber zu wenigen Terminen. Wir führen Kampagnen und Nachfassen durch und buchen Termine in Ihren Kalender.',
        items: ['Alles aus Connect und Care', 'Kampagnen: Suche, Social, E-Mail, Events', 'Jede Anfrage beantwortet und qualifiziert', 'Termine in Ihrem Kalender', 'Monatlicher Golive Action Score', 'Wöchentliche Seitenverbesserungen', '90 Tage, dann monatlich'] },
      { label: 'Damit alles läuft', for: 'Für jede bestehende Website oder jede Connect-Website nach dem Launch.',
        items: ['Software- und Sicherheitsupdates', 'Tägliche Backups und Verfügbarkeitsprüfungen', 'Kleine Inhaltsänderungen jeden Monat', 'Prüfung von Formularen und Buchungen', 'Monatlicher Statusbericht', 'Quartalsweises Review-Gespräch'] },
    ],
    tenderT: 'Haben Sie eine Ausschreibung oder ein RFP?', tenderD: 'Senden Sie es mit Ihrer Terminanfrage. Wir antworten innerhalb eines Werktags.', tenderBtn: 'Ausschreibung senden',
  },
  included: {
    title: 'In jedem Paket enthalten',
    items: [
      ['Ein erfahrenes Team, kein Account Manager', 'Sie sprechen mit den Menschen, die Ihre Website planen, gestalten und bauen.'],
      ['Alles gehört Ihnen', 'Domain, Website, CRM, Werbekonten und Daten laufen auf Ihren Namen.'],
      ['Seiten für das Smartphone', 'Jede Seite wird für die Smartphones Ihrer Zielgruppe gestaltet und getestet.'],
      ['Tempo und Such-Grundlagen', 'Schnelle Seiten, saubere Struktur und Google ab dem Launch eingerichtet.'],
      ['Schulung und Übergabe', 'Ihr Team lernt, Seiten zu bearbeiten und Anfragen nachzuverfolgen.'],
      ['Antwort innerhalb eines Werktags', 'Anfragen und Ausschreibungen erhalten innerhalb eines Werktags eine Antwort.'],
    ],
  },
  faq: {
    title: 'FAQ', sub: 'Noch Fragen? Stellen Sie sie uns im kostenlosen Planungsgespräch.',
    items: [
      { q: 'Mit wem arbeiten Sie?', a: 'Schulen und Universitäten, Krankenhäuser und Kliniken, Banken, SACCOs und Versicherer, NGOs und wachsende Unternehmen in Ostafrika und darüber hinaus.' },
      { q: 'Wie lange dauert eine Website?', a: 'Die meisten Connect-Projekte gehen in fünf bis sechs Wochen live, mit einem ersten Teil innerhalb von 14 Tagen nach Freigabe.' },
      { q: 'Was kostet eine Website?', a: 'Das hängt davon ab, was die Website leisten soll. Paket, Umfang und Ziele vereinbaren wir im kostenlosen Planungsgespräch und senden dann ein schriftliches Angebot.' },
      { q: 'Wem gehört die Website?', a: 'Ihnen. Domain, Website, CRM, Werbekonten und Daten laufen ab dem ersten Tag auf Ihren Namen.' },
      { q: 'Übernehmen Sie den Vertrieb für uns?', a: 'Mit Golive Sales Pipeline führen wir Kampagnen und Nachfassen durch und buchen qualifizierte Termine in Ihren Kalender. Ihr Team führt das Gespräch und schließt ab.' },
      { q: 'Können Sie auf unsere Ausschreibung antworten?', a: 'Ja. Senden Sie sie mit Ihrer Terminanfrage, und wir antworten innerhalb eines Werktags.' },
    ],
  },
  talk: { note: 'Antwort innerhalb eines Werktags', word: 'lass uns reden', sub: 'Erzählen Sie uns in einem kostenlosen 30-minütigen Planungsgespräch von Ihrer Organisation.' },
  booking: {
    title: 'Buchen Sie Ihr Planungsgespräch',
    intro: 'Ein kostenloses 30-minütiges Gespräch auf Google Meet mit Lincoln (auf Englisch). Wir sehen uns Ihre aktuelle Website vorher an. Sie erhalten:',
    covers: ['Ihre aktuelle Website und die Handlung, die Ihre Zielgruppe ausführen soll', 'Woher Anfragen heute kommen und wer sie nachverfolgt', 'Welches Paket passt: Connect, Sales Pipeline oder Care', 'Einen empfohlenen Umfang und was zuerst gebaut wird'],
  },
};

const pl: HomeDict = {
  meta: {
    title: 'Golive Interactive | Strony, które zamieniają zainteresowanie w działanie',
    description: 'Golive projektuje i tworzy strony internetowe dla szkół, szpitali, instytucji finansowych i organizacji pozarządowych, które zamieniają zainteresowanie w zapytania, rezerwacje i spotkania. Od 2012 roku.',
  },
  cta: 'Umów rozmowę',
  nav: { work: 'Realizacje', services: 'Usługi', packages: 'Pakiety', process: 'Proces', faqs: 'FAQ', sectors: 'Sektory', main: 'Menu główne', home: 'Strona główna Golive Interactive', language: 'Język', theme: 'Przełącz tryb jasny lub ciemny', dark: 'Tryb ciemny', light: 'Tryb jasny' },
  sectorLinks: ['Szkoły i uczelnie', 'Szpitale i kliniki', 'Instytucje finansowe', 'Organizacje pozarządowe i fundacje', 'Firmy'],
  pill: { studio: 'Studio internetowe ', short: 'Studio internetowe ', since: 'od 2012', serving: ' · Klienci w Afryce, USA, Wielkiej Brytanii i Ameryce Południowej', spots: (n, m) => `${n} wolne miejsca w ${m}`, month: 'styczniu 2027' },
  h1: ['Tworzymy strony, które zamieniają zainteresowanie w', 'działanie'],
  lead: 'Dla szkół, szpitali, instytucji finansowych i organizacji pozarządowych. Każde zapytanie trafia do konkretnej osoby, każdy wynik jest liczony, a wszystko należy do Ciebie.',
  note: ['bezpłatna 30-minutowa rozmowa,', 'bez sprzedawania'],
  seeWork: 'Zobacz realizacje',
  trusted: 'Zaufanie instytucji od 2012 roku',
  statement: '2030 rejestracji dostawców. 457 darowizn. 103 umówione konsultacje.\nDo tego służą nasze strony. Jeden partner od pierwszej wizyty do umówionego spotkania. Wszystko należy do Ciebie.',
  cases: {
    'ankole-grill': { sector: "Gastronomia", metric: "więcej rezerwacji", pill: "Rezerwacje +31%" },
    'ol-pejeta': { sector: "Ochrona przyrody", metric: "więcej wizyt w sklepie", pill: "Wizyty w sklepie +39%" },
    'ebee': { sector: "E-mobilność", metric: "wizyt w sklepie", pill: "617 wizyt w sklepie" },
    'mahindra-kenya': { sector: "Motoryzacja", metric: "więcej wizyt na stronie", pill: "Wizyty na stronie +32%" },
    'afex-hub': { sector: "Edukacja", metric: "umówione konsultacje", pill: "103 umówione konsultacje" },
    'dynamic-people': { sector: "Doradztwo HR", metric: "próśb o konsultacje w jeden kwartał", pill: "192 prośby o konsultacje" },
    'lanterns-for-light': { sector: "Organizacja pozarządowa", metric: "więcej darowizn online", pill: "Darowizny online +23%" },
    'abe': { sector: "Edukacja", metric: "zgłoszonych darowizn", pill: "388 zgłoszonych darowizn" },
    'oppenhaus': { sector: "Nieruchomości", metric: "rejestracji dostawców", pill: "2030 rejestracji dostawców" },
    'crestview': { sector: "Edukacja przedszkolna", metric: "pozyskanych klientów", pill: "176 pozyskanych klientów" },
  },
  work: { title: 'Ostatnie realizacje', all: 'Wszystkie projekty', alt: (c) => `Strona internetowa ${c}` },
  services: {
    title: 'Co robimy', sub: 'Sześć usług, jeden zespół. Każda należy do pakietu, więc zawsze wiesz, co otrzymujesz.',
    list: [
      { t: 'Projektowanie i tworzenie stron', d: 'Szybkie, dostępne strony zaplanowane wokół pytań, które Twoi odbiorcy zadają, zanim podejmą działanie.', tag: 'Connect' },
      { t: 'Obsługa zapytań i CRM', d: 'Formularze i rezerwacje trafiające do konkretnej osoby, z przypomnieniami, by żadne zapytanie nie ostygło.', tag: 'Connect' },
      { t: 'Kampanie i marketing cyfrowy', d: 'Wyszukiwarka, media społecznościowe i e-mail kierujące ludzi na strony gotowe zamienić zainteresowanie w spotkania.', tag: 'Sales Pipeline' },
      { t: 'Wydarzenia i doświadczenia na żywo', d: 'Premiery, dni otwarte i sympozja z rejestracjami zbieranymi i obsługiwanymi.', tag: 'Sales Pipeline' },
      { t: 'Strategia i marka', d: 'Pozycjonowanie, komunikaty i identyfikacja zbudowane wokół działania, którego oczekujesz od odbiorców.', tag: 'Plan' },
      { t: 'Opieka nad stroną', d: 'Aktualizacje, bezpieczeństwo, kopie zapasowe i comiesięczne kontrole, by strona wciąż przynosiła zapytania.', tag: 'Care' },
    ],
  },
  tools: {
    title: 'Narzędzia, których używamy', sub: 'Każde konto zakładamy na Twoje nazwisko, więc nic nie jest od nas zależne.',
    d: { 'Astro': 'Szybkie strony', 'Next.js': 'Aplikacje webowe', 'React': 'Funkcje interaktywne', 'WordPress': 'Łatwa edycja', 'Webflow': 'Budowanie wizualne', 'Framer': 'Szybkie wdrożenia', 'Drupal': 'Duże, złożone serwisy', 'Shopify': 'Sklepy internetowe', 'Sanity': 'Treści, które edytujesz', 'HubSpot': 'CRM na Twoje nazwisko', 'Mailchimp': 'Kontakt przez e-mail', 'WhatsApp': 'Szybkie odpowiedzi', 'Google Calendar': 'Umówione spotkania', 'Zapier': 'Połączone narzędzia', 'Figma': 'Projekty i prototypy', 'GitHub': 'Kod na Twoje nazwisko', 'Google Analytics': 'Ruch i działania', 'Search Console': 'Pozycje w Google', 'Google Ads': 'Kampanie w wyszukiwarce', 'Meta Ads': 'Kampanie w social media', 'Cloudflare': 'Hosting i bezpieczeństwo', 'Vercel': 'Podglądy i hosting', 'Netlify': 'Strony demonstracyjne', 'Supabase': 'Bazy danych' },
  },
  process: {
    title: 'Sześć tygodni od planu do startu', sub: 'Te same cztery kroki w każdym projekcie, z przeglądem razem z Tobą na koniec każdego z nich.',
    steps: [
      { t: 'Plan', d: 'Bezpłatna 30-minutowa rozmowa, potem krótkie warsztaty o odbiorcach, ofercie i oczekiwanym działaniu. Otrzymujesz plan stron i jasny zakres.', w: 'Tydzień 1' },
      { t: 'Projekt', d: 'Najpierw struktura stron, potem pełne projekty na telefon i komputer. Komentujesz projekty, a my dopracowujemy je razem z Tobą.', w: 'Tygodnie 2–3' },
      { t: 'Budowa', d: 'Tworzymy każdą stronę, łączymy formularze, rezerwacje i CRM oraz testujemy na telefonach, tabletach i przeglądarkach.', w: 'Tygodnie 3–5' },
      { t: 'Start i rozwój', d: 'Podłączamy domenę, konfigurujemy raporty i szkolimy zespół. Potem Care dba o działanie strony, a Sales Pipeline wypełnia Twój kalendarz.', w: 'Od tygodnia 6' },
    ],
  },
  team: {
    title: 'Jeden zespół na całą drogę',
    lead: 'Golive tworzy strony od 2012 roku. Lincoln Kamwaro Wangai kieruje strategią i kreacją, a Patricia Wanjira Warui relacjami z klientami. AI przyspiesza research i pierwsze wersje; każdą decyzję podejmują ludzie.',
    bullets: ['Dyrektor jest obecny na pierwszej rozmowie', 'Doświadczeni specjaliści planują, projektują i budują Twoją stronę', 'Jedna osoba odpowiedzialna za każdy krok, bez przekazywania między agencjami', 'Masz bezpośredni kontakt, a nie kolejkę zgłoszeń'],
    alt: 'Zespół Golive omawia wyniki',
  },
  resultsLabel: 'Wyniki',
  packages: {
    title: 'Wybierz pakiet', sub: 'Każdy pakiet ustalamy na piśmie po bezpłatnej rozmowie. Bez rozliczeń godzinowych.',
    list: [
      { label: 'Strona internetowa', for: 'Dla szkół, szpitali, instytucji finansowych i organizacji pozarządowych, które tracą zapytania między stroną a zespołem.',
        items: ['Strategia, treści i projekt', 'Szybka, mobilna i dostępna strona', 'Formularze i rezerwacje do konkretnej osoby', 'CRM na Twoje nazwisko', 'Panel raportów', 'Szkolenie i przekazanie', 'Pierwsza część online w 14 dni'] },
      { label: 'Najbardziej kompletny', for: 'Dla organizacji, które budzą zainteresowanie, ale mają za mało spotkań. Prowadzimy kampanie i kontakt z klientami oraz umawiamy spotkania w Twoim kalendarzu.',
        items: ['Wszystko z Connect i Care', 'Kampanie: wyszukiwarka, social media, e-mail, wydarzenia', 'Każde zapytanie obsłużone i zakwalifikowane', 'Spotkania w Twoim kalendarzu', 'Comiesięczny Golive Action Score', 'Cotygodniowe ulepszenia stron', '90 dni, potem z miesiąca na miesiąc'] },
      { label: 'Żeby wszystko działało', for: 'Dla każdej istniejącej strony lub każdej strony Connect po starcie.',
        items: ['Aktualizacje oprogramowania i zabezpieczeń', 'Codzienne kopie zapasowe i monitoring', 'Drobne zmiany treści co miesiąc', 'Kontrola formularzy i rezerwacji', 'Comiesięczny raport stanu', 'Kwartalna rozmowa podsumowująca'] },
    ],
    tenderT: 'Masz przetarg lub zapytanie ofertowe?', tenderD: 'Wyślij je razem z prośbą o rozmowę. Odpowiadamy w ciągu jednego dnia roboczego.', tenderBtn: 'Wyślij przetarg',
  },
  included: {
    title: 'W każdym pakiecie',
    items: [
      ['Doświadczony zespół, a nie opiekun klienta', 'Rozmawiasz z osobami, które planują, projektują i budują Twoją stronę.'],
      ['Wszystko należy do Ciebie', 'Domena, strona, CRM, konta reklamowe i dane są na Twoje nazwisko.'],
      ['Strony projektowane na telefon', 'Każda strona jest projektowana i testowana na telefonach Twoich odbiorców.'],
      ['Szybkość i podstawy SEO', 'Szybkie strony, czysta struktura i Google skonfigurowany od dnia startu.'],
      ['Szkolenie i przekazanie', 'Twój zespół uczy się edytować strony i obsługiwać zapytania.'],
      ['Odpowiedź w ciągu dnia roboczego', 'Zapytania i przetargi otrzymują odpowiedź w ciągu jednego dnia roboczego.'],
    ],
  },
  faq: {
    title: 'FAQ', sub: 'Masz jeszcze pytania? Zadaj je podczas bezpłatnej rozmowy.',
    items: [
      { q: 'Z kim współpracujecie?', a: 'Ze szkołami i uczelniami, szpitalami i klinikami, bankami, SACCO i ubezpieczycielami, organizacjami pozarządowymi i rozwijającymi się firmami w Afryce Wschodniej i poza nią.' },
      { q: 'Ile trwa stworzenie strony?', a: 'Większość projektów Connect startuje w pięć do sześciu tygodni, a pierwsza część jest online w 14 dni od akceptacji.' },
      { q: 'Ile kosztuje strona?', a: 'To zależy od tego, co strona ma robić. Pakiet, zakres i cele ustalamy podczas bezpłatnej rozmowy, a potem wysyłamy pisemną ofertę.' },
      { q: 'Do kogo należy strona?', a: 'Do Ciebie. Domena, strona, CRM, konta reklamowe i dane są na Twoje nazwisko od pierwszego dnia.' },
      { q: 'Czy zajmujecie się sprzedażą za nas?', a: 'W pakiecie Golive Sales Pipeline prowadzimy kampanie i kontakt z klientami oraz umawiamy kwalifikowane spotkania w Twoim kalendarzu. Twój zespół prowadzi spotkanie i finalizuje sprzedaż.' },
      { q: 'Czy odpowiecie na nasz przetarg?', a: 'Tak. Wyślij go razem z prośbą o rozmowę, a odpowiemy w ciągu jednego dnia roboczego.' },
    ],
  },
  talk: { note: 'odpowiadamy w ciągu dnia roboczego', word: 'porozmawiajmy', sub: 'Opowiedz nam o swojej organizacji podczas bezpłatnej 30-minutowej rozmowy.' },
  booking: {
    title: 'Umów rozmowę o planie strony',
    intro: 'Bezpłatna 30-minutowa rozmowa na Google Meet z Lincolnem (po angielsku). Przed rozmową przeglądamy Twoją obecną stronę. Otrzymasz:',
    covers: ['Ocenę obecnej strony i działania, którego oczekujesz od odbiorców', 'Skąd dziś przychodzą zapytania i kto je obsługuje', 'Który pakiet pasuje: Connect, Sales Pipeline czy Care', 'Rekomendowany zakres i co zbudować najpierw'],
  },
};

export const home: Record<Lang, HomeDict> = { en, sw, fr, es, de, pl };
