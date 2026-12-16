// The three services, framed as results (approved 16 Dec 2026): Be found = Care, Be answered = Connect, Be booked = Sales Pipeline.
// Public copy: value, never prices. British English. The free check is "with a director". No reply-time or tender lines.
export type ServiceKey = 'be-found' | 'be-answered' | 'be-booked';

export interface ServicePage {
  key: ServiceKey;
  result: string; // "Be found"
  service: string; // "Golive Care"
  title: string; // <title>
  description: string; // meta description, under 160 chars
  eyebrow: string;
  h1: [string, string];
  lead: string;
  problemTitle: string;
  problems: { t: string; d: string }[];
  doTitle: string;
  steps: { t: string; d: string }[];
  getsTitle: string;
  gets: string[];
  card: { line: string; bullets: string[] }; // homepage card
  proof: string[]; // case slugs with outcome results (no visit counts)
  ai: { t: string; d: string }; // "AI inside": what we set up, not a promised result
  pay: string;
  faqs: { q: string; a: string }[];
  covers: string[];
}

export const SERVICE_ORDER: ServiceKey[] = ['be-found', 'be-answered', 'be-booked'];

export const servicePages: Record<ServiceKey, ServicePage> = {
  'be-found': {
    key: 'be-found',
    result: 'Be found',
    service: 'Golive Care',
    title: 'Be Found on Google and AI Search in Kenya | Golive Care',
    description: 'Show up when buyers ask Google, ChatGPT or Gemini. Golive Care keeps your website fast, secure and visible, and checks it every month.',
    eyebrow: 'Be found · Golive Care',
    h1: ['Buyers ask Google and AI first.', 'Make sure they find you.'],
    lead: 'Before anyone calls you, they search, compare and ask an AI assistant. We make sure your organisation shows up with the right answer, and that your website keeps working every month.',
    problemTitle: 'Why good organisations stay invisible',
    problems: [
      { t: 'AI assistants describe you wrongly, or not at all', d: 'ChatGPT, Gemini and Google AI answers draw on what they can read about you. Old listings and thin pages lead to old or missing answers.' },
      { t: 'Your site slows down and drifts', d: 'Plugins age, pages break and forms stop sending. Nobody notices until enquiries dry up.' },
      { t: 'Nobody owns the monthly check', d: 'Marketing spend goes up, but no one can say whether people are finding you.' },
    ],
    doTitle: 'What we do',
    steps: [
      { t: 'Check what search and AI say about you', d: 'We test the questions your buyers ask on Google, ChatGPT and Gemini, and record where you appear and where you do not.' },
      { t: 'Fix the pages, listings and answers', d: 'Clear service pages, answer-first content, structured data and listings that search engines and AI assistants can understand.' },
      { t: 'Keep it working, every month', d: 'Updates, security, backups, uptime and form checks, with a short monthly report you can read in five minutes.' },
    ],
    getsTitle: 'What you get',
    gets: ['Monthly Google and AI visibility check', 'Pages and listings set up for AI answers', 'Software and security updates', 'Daily backups and uptime checks', 'Form and booking checks', 'Small content changes each month', 'Monthly health report and quarterly review', 'A fee credit if we miss a monthly check'],
    card: { line: 'Show up when buyers search Google or ask ChatGPT and Gemini.', bullets: ['Google and AI visibility, checked monthly', 'Site kept fast, secure and backed up', 'Fee credit if we miss a check'] },
    proof: ['lanterns-for-light', 'abe', 'afex-hub'],
    ai: { t: 'AI visibility', d: 'Every month we ask ChatGPT, Gemini and Google AI the questions your buyers ask, record what they say about you, and fix the facts and pages they read. A person reviews every change.' },
    pay: 'If we miss a monthly check, you get a fee credit. We agree in writing what we check and how you see it.',
    faqs: [
      { q: 'Can you get us mentioned by ChatGPT or Gemini?', a: 'No one can promise what an AI assistant will say. We make sure the facts about you are clear, consistent and easy for search engines and AI assistants to read, and we test the answers every month so you can see the change.' },
      { q: 'Do we need a new website first?', a: 'No. Care works with the website you already have. If the site itself is holding you back, we will say so on the free check.' },
      { q: 'Who looks after the site?', a: 'A named Golive expert checks and signs off every monthly check. AI handles the repeatable work.' },
    ],
    covers: ['What Google, ChatGPT and Gemini say about you today', 'Where your website slows or breaks', 'What to fix first', 'Free, with a director'],
  },
  'be-answered': {
    key: 'be-answered',
    result: 'Be answered',
    service: 'Golive Connect',
    title: 'Websites That Answer Every Enquiry in Nairobi | Golive Connect',
    description: 'A website, forms and follow-up that send every enquiry to a named person and a CRM in your name, so no enquiry goes cold.',
    eyebrow: 'Be answered · Golive Connect',
    h1: ['Interest is already there.', 'Make sure every enquiry is answered.'],
    lead: 'Most organisations do not lack interest. They lose it between the website and the team. We build the website, forms and follow-up that get every enquiry to a named person, and show you what happened to it.',
    problemTitle: 'Where enquiries are lost',
    problems: [
      { t: 'Forms go to an inbox nobody owns', d: 'Enquiries sit in a shared mailbox, get answered late or not at all, and the buyer moves on.' },
      { t: 'The website makes people work too hard', d: 'Slow pages, long forms and unclear next steps mean people leave before they ask.' },
      { t: 'No one can see the numbers', d: 'You cannot tell how many enquiries came in, who answered them or what they turned into.' },
    ],
    doTitle: 'What we do',
    steps: [
      { t: 'Plan around your buyers’ questions', d: 'We map what applicants, patients, members or donors need to know before they act, and the one action you want them to take.' },
      { t: 'Build the website and the follow-up', d: 'Fast, mobile-first pages, simple forms and bookings, reminders and a CRM set up in your organisation’s name.' },
      { t: 'Hand over a system your team can run', d: 'A reporting dashboard, training and a named owner for every enquiry, so the system keeps working after launch.' },
    ],
    getsTitle: 'What you get',
    gets: ['Strategy, content and design', 'Fast, mobile-first, accessible build', 'Forms and bookings to a named person', 'CRM set up in your name', 'Reporting dashboard', 'Training and handover', 'First live part within 14 days', 'Final payment once enquiries reach your inbox'],
    card: { line: 'Every enquiry reaches a named person and gets an answer.', bullets: ['Website, forms and bookings', 'Follow-up and CRM in your name', 'Final payment once enquiries arrive'] },
    proof: ['oppenhaus', 'dynamic-people', 'crestview'],
    ai: { t: 'AI front desk', d: 'An assistant on your website and WhatsApp answers common questions straight away, day or night, using only facts you approve. Anything it cannot answer goes to a named person on your team.' },
    pay: 'The final payment is due once enquiries reach your inbox. We agree in writing what counts before we start.',
    faqs: [
      { q: 'How long does it take?', a: 'Most Connect projects go live in five to six weeks, with a first live part within 14 days of sign-off.' },
      { q: 'Who owns the website and the CRM?', a: 'You do. The domain, the code and the CRM are set up in your organisation’s name.' },
      { q: 'Can you work with our current website?', a: 'Often, yes. On the free check we look at your current site and tell you whether it needs fixing or replacing.' },
    ],
    covers: ['Where enquiries leak between your website and your team', 'Who should own each enquiry', 'What to build first', 'Free, with a director'],
  },
  'be-booked': {
    key: 'be-booked',
    result: 'Be booked',
    service: 'Golive Sales Pipeline',
    title: 'Lead Generation That Books Meetings in Nairobi | Golive Sales Pipeline',
    description: 'We run the campaigns and follow-up and book qualified meetings into your calendar. Your team shows up and closes. Results-based fees available.',
    eyebrow: 'Be booked · Golive Sales Pipeline',
    h1: ['Fewer leads that go nowhere.', 'More meetings in your calendar.'],
    lead: 'We turn a quiet pipeline into a full calendar of buyers. We run the campaigns, answer and qualify every enquiry, and book meetings into your calendar. You just show up and close.',
    problemTitle: 'Why the calendar stays empty',
    problems: [
      { t: 'Marketing spend with no clear answer', d: 'Ads, posts and events run, but no one can say whether they bring in business.' },
      { t: 'Leads arrive, meetings do not', d: 'Enquiries come in but are not qualified or followed up fast enough to become a meeting.' },
      { t: 'Too many agencies, no single owner', d: 'One agency for ads, another for the website, nobody responsible for the meeting.' },
    ],
    doTitle: 'What we do',
    steps: [
      { t: 'Agree what a good meeting is', d: 'Together we define the buyer you want, the meeting that counts and how you will see it in your own calendar.' },
      { t: 'Run the campaigns and follow-up', d: 'Search, social, email and events send people to pages built to turn interest into a meeting. Every enquiry is answered and qualified.' },
      { t: 'Book, report and improve every week', d: 'Qualified meetings land in your calendar. You get a monthly Golive Action Score and we improve the pages every week.' },
    ],
    getsTitle: 'What you get',
    gets: ['Everything in Connect and Care', 'Campaigns: search, social, email, events', 'Enquiries answered and qualified', 'Meetings booked into your calendar', 'Results-based fees available', 'Monthly Golive Action Score', 'Weekly page improvements', '90 days, then month to month'],
    card: { line: 'Qualified meetings in your calendar. You show up and close.', bullets: ['Campaigns: search, social, email, events', 'Enquiries answered and qualified', 'Results-based fees available'] },
    proof: ['afex-hub', 'ankole-grill', 'dynamic-people'],
    ai: { t: 'AI lead scoring and follow-up', d: 'Every enquiry is scored against your best-fit buyer and followed up on time, so no lead is left waiting. Our team checks the score, qualifies the lead and books the meeting.' },
    pay: 'Part of our fee can depend on results: fees tied to qualified meetings held. We do not promise sales: we book the meetings and your team closes.',
    faqs: [
      { q: 'Do you handle sales for us?', a: 'We run the campaigns and follow-up and book qualified meetings into your calendar. Your team takes the meeting and closes.' },
      { q: 'Do you charge for results?', a: 'In part, yes. Results-based fees tied to qualified meetings held are available. We agree what counts as a result in writing before we start.' },
      { q: 'How soon will we see meetings?', a: 'We agree a realistic target on the free check, based on your sector, your offer and what is already working. Sales Pipeline runs for 90 days, then month to month.' },
    ],
    covers: ['Where your next meetings can come from', 'What a qualified meeting looks like for you', 'Which service fits: Connect, Care or Sales Pipeline', 'Free, with a director'],
  },
};

// The four sector doors (landing pages for ads and search).
export const SECTOR_DOORS = [
  { href: '/education', t: 'Schools and universities', d: 'More applications and open-day bookings.' },
  { href: '/healthcare', t: 'Hospitals and clinics', d: 'More appointment requests that turn into visits.' },
  { href: '/financial-institutions', t: 'SACCOs, banks and insurers', d: 'More member, loan and policy enquiries.' },
  { href: '/ngo', t: 'NGOs and foundations', d: 'More donors and partners who come back.' },
];
